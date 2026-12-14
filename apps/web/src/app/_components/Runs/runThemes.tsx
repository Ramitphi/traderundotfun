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
	/** Accent colour for text. */
	text: string;
	/** The square the icon sits in. */
	mark: string;
	border: string;
	hoverBorder: string;
	/** The coloured wash across the top of a card or banner. */
	wash: string;
	chip: string;
	button: string;
}

/**
 * Each theme's colour and icon. The class names are written out in full so
 * the stylesheet build can find them.
 */
export const THEME_STYLES: Record<TRunTheme, IThemeStyle> = {
	CLASSIC: {
		icon: FaLayerGroup,
		text: "text-lime-300",
		mark: "bg-lime-400/15 text-lime-300",
		border: "border-lime-400/30",
		hoverBorder: "hover:border-lime-400",
		wash: "bg-gradient-to-br from-lime-400/15 via-lime-400/5 to-transparent",
		chip: "border-lime-400/30 bg-lime-400/10 text-lime-200",
		button: "bg-lime-400 text-zinc-950 group-hover:bg-lime-300",
	},
	MICRO_CAPS: {
		icon: FaGem,
		text: "text-sky-300",
		mark: "bg-sky-400/15 text-sky-300",
		border: "border-sky-400/30",
		hoverBorder: "hover:border-sky-400",
		wash: "bg-gradient-to-br from-sky-400/20 via-sky-400/5 to-transparent",
		chip: "border-sky-400/30 bg-sky-400/10 text-sky-200",
		button: "bg-sky-400 text-zinc-950 group-hover:bg-sky-300",
	},
	HOT_HANDS: {
		icon: FaFire,
		text: "text-orange-300",
		mark: "bg-orange-400/15 text-orange-300",
		border: "border-orange-400/30",
		hoverBorder: "hover:border-orange-400",
		wash: "bg-gradient-to-br from-orange-400/20 via-orange-400/5 to-transparent",
		chip: "border-orange-400/30 bg-orange-400/10 text-orange-200",
		button: "bg-orange-400 text-zinc-950 group-hover:bg-orange-300",
	},
	PUMP_GRADS: {
		icon: FaGraduationCap,
		text: "text-fuchsia-300",
		mark: "bg-fuchsia-400/15 text-fuchsia-300",
		border: "border-fuchsia-400/30",
		hoverBorder: "hover:border-fuchsia-400",
		wash: "bg-gradient-to-br from-fuchsia-400/20 via-fuchsia-400/5 to-transparent",
		chip: "border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-200",
		button: "bg-fuchsia-400 text-zinc-950 group-hover:bg-fuchsia-300",
	},
	COMEBACK: {
		icon: FaArrowRotateLeft,
		text: "text-violet-300",
		mark: "bg-violet-400/15 text-violet-300",
		border: "border-violet-400/30",
		hoverBorder: "hover:border-violet-400",
		wash: "bg-gradient-to-br from-violet-400/20 via-violet-400/5 to-transparent",
		chip: "border-violet-400/30 bg-violet-400/10 text-violet-200",
		button: "bg-violet-400 text-zinc-950 group-hover:bg-violet-300",
	},
	SURVIVORS: {
		icon: FaShieldHalved,
		text: "text-teal-300",
		mark: "bg-teal-400/15 text-teal-300",
		border: "border-teal-400/30",
		hoverBorder: "hover:border-teal-400",
		wash: "bg-gradient-to-br from-teal-400/20 via-teal-400/5 to-transparent",
		chip: "border-teal-400/30 bg-teal-400/10 text-teal-200",
		button: "bg-teal-400 text-zinc-950 group-hover:bg-teal-300",
	},
	FRESH: {
		icon: FaSeedling,
		text: "text-yellow-300",
		mark: "bg-yellow-400/15 text-yellow-300",
		border: "border-yellow-400/30",
		hoverBorder: "hover:border-yellow-400",
		wash: "bg-gradient-to-br from-yellow-400/20 via-yellow-400/5 to-transparent",
		chip: "border-yellow-400/30 bg-yellow-400/10 text-yellow-200",
		button: "bg-yellow-400 text-zinc-950 group-hover:bg-yellow-300",
	},
};

/** The theme's icon in its coloured square. */
export const ThemeMark = ({
	theme,
	size = "md",
}: {
	theme: TRunTheme;
	size?: "sm" | "md" | "lg";
}) => {
	const { icon: Icon, mark } = THEME_STYLES[theme];

	const box =
		size === "lg"
			? "size-14 rounded-2xl text-2xl"
			: size === "sm"
				? "size-7 rounded-lg text-sm"
				: "size-11 rounded-xl text-xl";

	return (
		<span
			aria-hidden="true"
			className={`flex shrink-0 items-center justify-center ${box} ${mark}`}
		>
			<Icon />
		</span>
	);
};

/** The rules that define a theme's board, as small pills. */
export const ThemeFacts = ({ theme }: { theme: TRunTheme }) => (
	<ul className="flex flex-wrap gap-1.5">
		{RUN_THEME_CONFIG[theme].facts.map((fact) => (
			<li
				className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${THEME_STYLES[theme].chip}`}
				key={fact}
			>
				{fact}
			</li>
		))}
	</ul>
);
