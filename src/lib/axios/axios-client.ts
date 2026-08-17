import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

import { env } from "@/config/env";

// The backend issues the access/refresh token pair as httpOnly cookies
// (see scentreme-server auth.controller.ts). `withCredentials` lets the
// browser attach/receive those cookies on every request; the auth
// middleware (scentreme-server src/app/middleware/auth.ts) reads the
// Authorization header first and falls back to the accessToken cookie,
// so no manual token handling is required on the client for normal calls.
export const axiosClient = axios.create({
  baseURL: env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const REFRESH_TOKEN_PATH = "/auth/refresh-token";
const LOGIN_PATH = "/auth/login";

let refreshPromise: Promise<boolean> | null = null;

async function refreshAccessToken(): Promise<boolean> {
  try {
    await axios.post(
      `${env.NEXT_PUBLIC_API_URL}${REFRESH_TOKEN_PATH}`,
      {},
      { withCredentials: true },
    );
    return true;
  } catch {
    return false;
  }
}

axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;

    const isAuthEndpoint =
      originalRequest?.url?.includes(REFRESH_TOKEN_PATH) ||
      originalRequest?.url?.includes(LOGIN_PATH);

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint
    ) {
      originalRequest._retry = true;

      refreshPromise ??= refreshAccessToken();
      const refreshed = await refreshPromise;
      refreshPromise = null;

      if (refreshed) {
        return axiosClient(originalRequest);
      }
    }

    return Promise.reject(error);
  },
);
