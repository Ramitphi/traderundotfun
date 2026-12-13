import type { TTeamFormat, TTeamRole } from "@coinclash/packages";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface TeamStore {
	selectedFormat: TTeamFormat;
	setSelectedFormat: (format: TTeamFormat) => void;
	/** The empty role slot the next added token goes into. Null means the first empty slot. */
	targetRole: TTeamRole | null;
	setTargetRole: (role: TTeamRole | null) => void;
}

export const useTeamStore = create<TeamStore>()(
	devtools((set) => ({
		selectedFormat: "MINI",
		setSelectedFormat: (format) => {
			set({ selectedFormat: format, targetRole: null });
		},
		targetRole: null,
		setTargetRole: (role) => {
			set({ targetRole: role });
		},
	})),
);
