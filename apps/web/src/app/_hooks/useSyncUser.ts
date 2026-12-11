import { useEffect, useRef } from "react";
import { api } from "~/trpc/react";
import { useTradeWallet } from "./useTradeWallet";

export const useSyncUser = () => {
  const lastSyncKeyRef = useRef<string | null>(null);

  const { ready, authenticated, address, user } = useTradeWallet();

  const { mutate, isError, isPending, isSuccess, reset, data, error } =
    api.user.syncUser.useMutation({
      retry: (failureCount, error) => {
        if (
          error.data?.code === "UNAUTHORIZED" ||
          error.data?.code === "FORBIDDEN" ||
          error.data?.code === "BAD_REQUEST"
        ) {
          return false;
        } else {
          return failureCount < 2;
        }
      },
      retryDelay: 1000,
    });

  useEffect(() => {
    if (!ready) return;

    if (!authenticated) {
      lastSyncKeyRef.current = null;
      reset();
      return;
    }

    if (address && user?.id) {
      const currSyncKey = `${user.id}:${address}`;

      if (currSyncKey === lastSyncKeyRef.current) return;

      lastSyncKeyRef.current = currSyncKey;

      mutate(undefined, {
        onError: () => {
          if (lastSyncKeyRef.current === currSyncKey) {
            lastSyncKeyRef.current = null;
          }
        },
      });
    }
  }, [ready, authenticated, address, user?.id, mutate, reset]);

  return { isError, isPending, isSuccess, error, dbUser: data };
};
