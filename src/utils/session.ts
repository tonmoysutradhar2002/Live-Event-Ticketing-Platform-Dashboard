// The tokens of the signed-in user, kept in localStorage
import { useSyncExternalStore } from "react";

const ACCESS_KEY = "accessToken";
const REFRESH_KEY = "refreshToken";
const CHANGE_EVENT = "session-change";

const notify = () => window.dispatchEvent(new Event(CHANGE_EVENT));

export const getAccessToken = () => localStorage.getItem(ACCESS_KEY);
export const getRefreshToken = () => localStorage.getItem(REFRESH_KEY);

export const saveSession = (accessToken: string, refreshToken: string) => {
  localStorage.setItem(ACCESS_KEY, accessToken);
  localStorage.setItem(REFRESH_KEY, refreshToken);
  notify();
};

export const clearSession = () => {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  notify();
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange); // signed in or out in another tab
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

// null while the page is still loading, because the server does not know the token
export const useIsSignedIn = (): boolean | null =>
  useSyncExternalStore<boolean | null>(
    subscribe,
    () => getAccessToken() !== null,
    () => null
  );
