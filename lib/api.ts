export const API_URL = process.env.NEXT_PUBLIC_BASE_URL;

/** The API's own message when it sent one, otherwise the given fallback. */
export const getErrorMessage = (error: unknown, fallback: string): string =>
  (error as { response?: { data?: { message?: string } } })?.response?.data?.message || fallback;
