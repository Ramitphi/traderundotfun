import type { TTeamFormat } from "@coinclash/packages";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface TeamStore {
	selectedFormat: TTeamFormat;
	setSelectedFormat: (format: TTeamFormat) => void;
}

export const useTeamStore = create<TeamStore>()(
	devtools((set) => ({
		selectedFormat: "MINI",
		setSelectedFormat: (format) => {
			set({ selectedFormat: format });
		},
	})),
);
