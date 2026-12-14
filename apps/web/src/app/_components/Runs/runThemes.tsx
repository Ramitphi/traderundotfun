import { RUN_THEME_CONFIG, type TRunTheme } from "@coinclash/packages";
import type { IconType } from "react-icons";
import {
	FaArrowRotateLeft,
	FaFire,
	FaGem,
	FaGraduationCap,
	FaLayerGroup,
	FaSeedling,
	FaShieldHalved,
} from "react-icons/fa6";

interface IThemeStyle {
	icon: IconType;
	/** The theme's one colour: the tile, the rotation bar and the accent text. */
	color: string;
	/** Three letters printed under the icon on the tile. */
	code: string;
}

/** Each theme's colour, icon and short code. */
export const THEME_STYLES: Record<TRunTheme, IThemeStyle> = {
	CLASSIC: { icon: FaLayerGroup, color: "#b6f23c", code: "CLS" },
	MICRO_CAPS: { icon: FaGem, color: "#4cc3ff", code: "MIC" },
	HOT_HANDS: { icon: FaFire, color: "#ff8a3c", code: "HOT" },
	PUMP_GRADS: { icon: FaGraduationCap, color: "#f06bf2", code: "PMP" },
	COMEBACK: { icon: FaArrowRotateLeft, color: "#9d8cff", code: "CMB" },
	SURVIVORS: { icon: FaShieldHalved, color: "#2fd8b6", code: "SRV" },
	FRESH: { icon: FaSeedling, color: "#ffd43b", code: "NEW" },
};

/** The solid block in the theme's colour that opens a row or a banner. */
export const ThemeTile = ({
	theme,
	wide = false,
}: {
	theme: TRunTheme;
	wide?: boolean;
}) => {
	const { icon: Icon, color, code } = THEME_STYLES[theme];

	return (
		<span
			aria-hidden="true"
			className={`flex shrink-0 flex-col items-center justify-center gap-1 self-stretch font-mono text-[10px] font-bold tracking-widest text-[#0a0c0f] ${wide ? "w-16" : "w-14"}`}
			style={{ backgroundColor: color }}
		>
			<Icon className="text-xl" />
			{code}
		</span>
	);
};

/** The theme's icon in its colour, for lists and tables. */
export const ThemeIcon = ({ theme }: { theme: TRunTheme }) => {
	const { icon: Icon, color } = THEME_STYLES[theme];

	return <Icon aria-hidden="true" className="shrink-0" style={{ color }} />;
};

/** The rules that define a theme's board, as small outlined tags. */
export const ThemeFacts = ({ theme }: { theme: TRunTheme }) => (
	<ul className="flex flex-wrap gap-1.5">
		{RUN_THEME_CONFIG[theme].facts.map((fact) => (
			<li
				className="desk-tag"
				key={fact}
				style={{ color: THEME_STYLES[theme].color }}
			>
				{fact}
			</li>
		))}
	</ul>
);
