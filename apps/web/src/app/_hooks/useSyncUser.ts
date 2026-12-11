import { useEffect, useRef } from "react";
import { useUserStore } from "~/app/_stores/user.store";
import { api } from "~/trpc/react";
import { useTradeWallet } from "./useTradeWallet";

export const useSyncUser = () => {
  const lastSyncKeyRef = useRef<string | null>(null);

  const setDbUser = useUserStore((state) => state.setDbUser);

  const setIsUserLoading = useUserStore((state) => state.setIsUserLoading);

  const setIsUserError = useUserStore((state) => state.setIsUserError);

  const setIsUserSuccess = useUserStore((state) => state.setIsUserSuccess);

  const { ready, authenticated, address, user } = useTradeWallet();

  const { mutate, reset } = api.user.syncUser.useMutation({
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

    if (!authenticated || !address || !user?.id) {
      lastSyncKeyRef.current = null;
      setDbUser(null);
      reset();
      setIsUserLoading(false);
      setIsUserError(false);
      setIsUserSuccess(false);
      return;
    }

    const currSyncKey = `${user.id}:${address}`;

    if (currSyncKey === lastSyncKeyRef.current) return;

    lastSyncKeyRef.current = currSyncKey;

    setDbUser(null);

    setIsUserLoading(true);
    setIsUserError(false);
    setIsUserSuccess(false);

    mutate(undefined, {
      onSuccess: (data) => {
        if (currSyncKey === lastSyncKeyRef.current) {
          setDbUser(data);
          setIsUserSuccess(true);
          setIsUserLoading(false);
          setIsUserError(false);
        }
      },
      onError: () => {
        if (lastSyncKeyRef.current === currSyncKey) {
          lastSyncKeyRef.current = null;
          setDbUser(null);
          setIsUserLoading(false);
          setIsUserError(true);
          setIsUserSuccess(false);
        }
      },
    });
  }, [
    ready,
    authenticated,
    address,
    user?.id,
    mutate,
    reset,
    setDbUser,
    setIsUserLoading,
    setIsUserError,
    setIsUserSuccess,
  ]);
};
