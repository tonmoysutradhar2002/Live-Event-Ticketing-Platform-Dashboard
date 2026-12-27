import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { clearSession, getAccessToken, getRefreshToken, saveSession } from "@/utils/session";
import { API_URL } from "./baseUrl";
import type { ApiResponse, Tokens } from "./types";

const BASE_URL = `${API_URL}/api/v1`;

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers) => {
    const token = getAccessToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const refreshSession = async (): Promise<boolean> => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    return false;
  }
  try {
    const response = await fetch(`${BASE_URL}/auth/refresh-tokens`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });
    if (!response.ok) {
      return false;
    }
    const body: ApiResponse<{ tokens: Tokens }> = await response.json();
    const { access, refresh } = body.data.attributes.tokens;
    saveSession(access.token, refresh.token);
    return true;
  } catch {
    return false;
  }
};

// A refresh token works only once, so requests that fail together share one refresh
let runningRefresh: Promise<boolean> | null = null;
const refreshOnce = () => {
  runningRefresh ??= refreshSession().finally(() => {
    runningRefresh = null;
  });
  return runningRefresh;
};

// Gets a new access token when the old one has expired, and repeats the request
const baseQueryWithRefresh: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions
) => {
  const usedToken = getAccessToken();
  const result = await baseQuery(args, api, extraOptions);
  const url = typeof args === "string" ? args : args.url;
  if (result.error?.status !== 401 || !usedToken || url.startsWith("/auth/")) {
    return result;
  }
  // Another request may have refreshed the session in the meantime
  if (getAccessToken() !== usedToken || (await refreshOnce())) {
    return baseQuery(args, api, extraOptions);
  }
  clearSession();
  return result;
};

// The endpoints are in the features folder
export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithRefresh,
  tagTypes: ["Booking"],
  endpoints: () => ({}),
});
