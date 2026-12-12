import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const useSelectedTokens = () => {
  const searchParams = useSearchParams();

  const router = useRouter();

  const pathname = usePathname();

  const tokens = searchParams.get("tokens") ?? "";

  const selectedTokenIds = tokens
    .split(",")
    .map((token) => token.trim())
    .filter((token) => token.length > 0);

  const uniqueTokenIds = [...new Set(selectedTokenIds)];

  const selectToken = (tokenId: string) => {
    if (uniqueTokenIds.length >= 5) return;

    if (uniqueTokenIds.includes(tokenId)) return;

    const updatedTokenIds = [...uniqueTokenIds, tokenId].join(",");

    const params = new URLSearchParams(searchParams);

    params.set("tokens", updatedTokenIds);

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const unselectToken = (tokenId: string) => {
    if (!uniqueTokenIds.length) return;

    const filteredTokenIds = uniqueTokenIds.filter((id) => id !== tokenId);

    const params = new URLSearchParams(searchParams);

    if (filteredTokenIds.length === 0) {
      params.delete("tokens");
    } else {
      const modifiedTokenids = filteredTokenIds.join(",");
      params.set("tokens", modifiedTokenids);
    }

    const queryString = params.toString();

    const updatedPathname = queryString
      ? `${pathname}?${queryString}`
      : pathname;

    router.replace(updatedPathname, { scroll: false });
  };

  const clearSelectedTokens = () => {
    const params = new URLSearchParams(searchParams);

    params.delete("tokens");

    const queryString = params.toString();

    const updatedPathname = queryString
      ? `${pathname}?${queryString}`
      : pathname;

    router.replace(updatedPathname, { scroll: false });
  };

  return { uniqueTokenIds, selectToken, unselectToken, clearSelectedTokens };
};
