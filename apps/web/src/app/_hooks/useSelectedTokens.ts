import {
	TEAM_FORMAT_CONFIG,
	type TTeamPick,
	type TTeamRole,
} from "@coinclash/packages";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTeamStore } from "../_stores/team.store";

type TLineup = Partial<Record<TTeamRole, string>>;

const PICKS_PARAM = "picks";

/** Reads `ALPHA:bonk,ANCHOR:solana`, keeping only roles of the format and the first use of each token. */
const parseLineup = (raw: string, roles: readonly TTeamRole[]): TLineup => {
	const lineup: TLineup = {};
	const usedTokens = new Set<string>();

	for (const entry of raw.split(",")) {
		const [role, tokenId] = entry.split(":").map((part) => part.trim());

		if (!role || !tokenId) continue;
		if (!roles.includes(role as TTeamRole)) continue;
		if (lineup[role as TTeamRole] || usedTokens.has(tokenId)) continue;

		lineup[role as TTeamRole] = tokenId;
		usedTokens.add(tokenId);
	}

	return lineup;
};

export const useSelectedTokens = () => {
	const searchParams = useSearchParams();

	const router = useRouter();

	const pathname = usePathname();

	const { selectedFormat, targetRole, setTargetRole } = useTeamStore();

	const roles: readonly TTeamRole[] = TEAM_FORMAT_CONFIG[selectedFormat].roles;

	const lineup = parseLineup(searchParams.get(PICKS_PARAM) ?? "", roles);

	const picks: TTeamPick[] = roles.flatMap((role) => {
		const tokenId = lineup[role];
		return tokenId ? [{ tokenId, role }] : [];
	});

	const uniqueTokenIds = picks.map(({ tokenId }) => tokenId);

	const emptyRoles = roles.filter((role) => !lineup[role]);

	/** The slot the next added token will fill. */
	const nextRole =
		targetRole && emptyRoles.includes(targetRole)
			? targetRole
			: (emptyRoles[0] ?? null);

	const writeLineup = (next: TLineup) => {
		const params = new URLSearchParams(searchParams);

		const value = roles
			.flatMap((role) => {
				const tokenId = next[role];
				return tokenId ? [`${role}:${tokenId}`] : [];
			})
			.join(",");

		if (value) {
			params.set(PICKS_PARAM, value);
		} else {
			params.delete(PICKS_PARAM);
		}

		const queryString = params.toString();

		router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
			scroll: false,
		});
	};

	const roleOf = (tokenId: string) =>
		roles.find((role) => lineup[role] === tokenId);

	const selectToken = (tokenId: string) => {
		if (!nextRole || roleOf(tokenId)) return;

		writeLineup({ ...lineup, [nextRole]: tokenId });
		setTargetRole(null);
	};

	const unselectToken = (tokenId: string) => {
		const role = roleOf(tokenId);

		if (!role) return;

		const next = { ...lineup };
		delete next[role];

		writeLineup(next);
	};

	/** Moves a picked token to another role, swapping with whatever token holds it. */
	const assignRole = (tokenId: string, role: TTeamRole) => {
		const currentRole = roleOf(tokenId);

		if (!currentRole || currentRole === role) return;

		const displaced = lineup[role];

		const next = { ...lineup, [role]: tokenId };

		if (displaced) {
			next[currentRole] = displaced;
		} else {
			delete next[currentRole];
		}

		writeLineup(next);
	};

	const clearSelectedTokens = () => {
		writeLineup({});
		setTargetRole(null);
	};

	return {
		lineup,
		picks,
		uniqueTokenIds,
		nextRole,
		selectToken,
		unselectToken,
		assignRole,
		clearSelectedTokens,
	};
};
