import { COOKIE_NAME } from "../constants/game";

export function saveCookie(data: object): void {
  const exp = new Date(Date.now() + 365 * 864e5).toUTCString();
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(data))}; expires=${exp}; path=/`;
}

export function loadCookie(): Record<string, unknown> | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]*)`));
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match[1]));
  } catch {
    return null;
  }
}
