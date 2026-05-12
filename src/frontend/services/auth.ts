import { apiRequest } from "@/services/api";

export type AuthTokens = {
  access: string;
  refresh: string;
};

export async function login(username: string, password: string): Promise<AuthTokens> {
  return apiRequest<AuthTokens>("/auth/login/", {
    method: "POST",
    body: JSON.stringify({ username, password })
  });
}

export async function refreshAccessToken(refresh: string): Promise<Pick<AuthTokens, "access">> {
  return apiRequest<Pick<AuthTokens, "access">>("/auth/refresh/", {
    method: "POST",
    body: JSON.stringify({ refresh })
  });
}

export async function logout(accessToken: string, refreshToken: string): Promise<void> {
  await apiRequest<void>("/auth/logout/", {
    method: "POST",
    accessToken,
    body: JSON.stringify({ refresh: refreshToken })
  });
}
