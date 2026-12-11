import { create } from "zustand";
import { devtools } from "zustand/middleware";

type UserStore = {
  dbUser: null;
};

const useUserStore = create<UserStore>()(
  devtools((set) => ({
    dbUser: null,
  })),
);
