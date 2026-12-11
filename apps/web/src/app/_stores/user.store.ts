import type { IUser } from "@coinclash/packages";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

type UserStore = {
  isUserLoading: boolean;
  setIsUserLoading: (val: boolean) => void;
  isUserError: boolean;
  setIsUserError: (val: boolean) => void;
  isUserSuccess: boolean;
  setIsUserSuccess: (val: boolean) => void;
  dbUser: null | IUser;
  setDbUser: (dbUser: null | IUser) => void;
};

export const useUserStore = create<UserStore>()(
  devtools((set) => ({
    isUserError: false,
    setIsUserError: (val) => {
      set({ isUserError: val });
    },

    isUserSuccess: false,
    setIsUserSuccess: (val) => {
      set({ isUserSuccess: val });
    },

    isUserLoading: false,
    setIsUserLoading(val) {
      set({ isUserLoading: val });
    },

    dbUser: null,
    setDbUser: (dbUser) => {
      set({ dbUser });
    },
  })),
);
