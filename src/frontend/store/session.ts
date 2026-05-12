export type SessionState = {
  accessToken: string | null;
  refreshToken: string | null;
};

type PersistedSession = {
  accessToken: string;
  refreshToken: string;
};

export const initialSessionState: SessionState = {
  accessToken: null,
  refreshToken: null
};

const ACCESS_TOKEN_KEY = "ovaflow.access";
const REFRESH_TOKEN_KEY = "ovaflow.refresh";

export function getSession(): SessionState {
  if (typeof window === "undefined") {
    return initialSessionState;
  }

  return {
    accessToken: window.localStorage.getItem(ACCESS_TOKEN_KEY),
    refreshToken: window.localStorage.getItem(REFRESH_TOKEN_KEY)
  };
}

export function setSession(session: PersistedSession): void {
  window.localStorage.setItem(ACCESS_TOKEN_KEY, session.accessToken);
  window.localStorage.setItem(REFRESH_TOKEN_KEY, session.refreshToken);
}

export function setAccessToken(accessToken: string): void {
  window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
}

export function clearSession(): void {
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(REFRESH_TOKEN_KEY);
}
