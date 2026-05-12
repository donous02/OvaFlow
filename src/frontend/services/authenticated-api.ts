import { refreshAccessToken } from "@/services/auth";
import { apiRequest } from "@/services/api";
import { clearSession, getSession, setAccessToken } from "@/store/session";

type AuthenticatedOptions = RequestInit & {
  accessToken?: never;
};

export async function authenticatedRequest<TResponse>(
  path: string,
  options: AuthenticatedOptions = {}
): Promise<TResponse> {
  const session = getSession();

  if (!session.accessToken || !session.refreshToken) {
    throw new Error("Sign in required.");
  }

  try {
    return await apiRequest<TResponse>(path, {
      ...options,
      accessToken: session.accessToken
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (!message.toLowerCase().includes("token")) {
      throw err;
    }

    try {
      const refreshed = await refreshAccessToken(session.refreshToken);
      setAccessToken(refreshed.access);
      return await apiRequest<TResponse>(path, {
        ...options,
        accessToken: refreshed.access
      });
    } catch (refreshError) {
      clearSession();
      throw refreshError;
    }
  }
}
