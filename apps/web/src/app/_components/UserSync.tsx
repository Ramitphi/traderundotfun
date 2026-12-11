"use client";

import { useSyncUser } from "~/app/_hooks/useSyncUser";

export const UserSync = () => {
  useSyncUser();
  return null;
};
