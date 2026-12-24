import { useSession } from "next-auth/react";

/** The signed-in customer's API token, or undefined while signed out. */
export const useAccessToken = (): string | undefined => {
  const { data: session } = useSession();
  return (session?.user as { accessToken?: string } | undefined)?.accessToken;
};

export const authHeaders = (token?: string) => ({ headers: { Authorization: `Bearer ${token}` } });
