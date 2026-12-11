import { privy } from "./client";

export const verifyPrivyAccessToken = async (accessToken: string) => {
  const verifiedClaims = await privy
    .utils()
    .auth()
    .verifyAccessToken(accessToken);

  return verifiedClaims;
};
