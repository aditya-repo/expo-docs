import axios, { AxiosError, AxiosInstance } from "axios";
import * as SecureStore from "expo-secure-store";

export type NormalizedApiError = {
  status: number | null;
  code?: string;
  message: string;
  details?: unknown;
};

let cachedAccessToken: string | null = null;
let isRefreshing = false;
let pendingQueue: Array<() => void> = [];

async function getAccessToken(): Promise<string | null> {
  if (cachedAccessToken) return cachedAccessToken;
  const token = await SecureStore.getItemAsync("accessToken");
  cachedAccessToken = token ?? null;
  return cachedAccessToken;
}

async function setAccessToken(token: string | null): Promise<void> {
  cachedAccessToken = token;
  if (token) await SecureStore.setItemAsync("accessToken", token);
  else await SecureStore.deleteItemAsync("accessToken");
}

export function createApiClient(baseURL: string): AxiosInstance {
  const client = axios.create({
    baseURL,
    headers: { "Content-Type": "application/json" },
  });

  client.interceptors.request.use(async (config) => {
    const token = await getAccessToken();
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (r) => r,
    async (error: AxiosError) => {
      const status = error.response?.status ?? null;
      if (status === 401 && !error.config?._retry) {
        if (isRefreshing) {
          await new Promise<void>((resolve) => pendingQueue.push(resolve));
        } else {
          isRefreshing = true;
          try {
            const newToken = await refreshToken();
            await setAccessToken(newToken);
          } catch (_) {
            await setAccessToken(null);
          } finally {
            isRefreshing = false;
            pendingQueue.forEach((fn) => fn());
            pendingQueue = [];
          }
        }
        const original = error.config!;
        (original as any)._retry = true;
        const token = await getAccessToken();
        if (token) {
          original.headers = original.headers ?? {};
          (original.headers as any).Authorization = `Bearer ${token}`;
          return client(original);
        }
      }

      const normalized: NormalizedApiError = {
        status,
        code: (error.response?.data as any)?.code,
        message:
          (error.response?.data as any)?.message ||
          error.message ||
          "Unknown error",
        details: error.response?.data,
      };
      return Promise.reject(normalized);
    }
  );

  return client;
}

async function refreshToken(): Promise<string> {
  // Implement your refresh flow
  // Example: call a refresh endpoint using a separate minimal axios instance
  // throw on failure to force logout
  throw new Error("Refresh token not implemented");
}
