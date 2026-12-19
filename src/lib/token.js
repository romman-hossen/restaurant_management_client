import { authClient } from "@/lib/auth-client";

// The token (JWT) for the restaurant server. It is kept in the browser's
// sessionStorage, so it is gone when the tab closes, and it works for 15
// minutes. Better Auth gives a new one while the login is valid.
const KEY = "token";
export const LOGIN_ENDED = "login-ended";

export const readToken = () => sessionStorage.getItem(KEY);
export const clearToken = () => sessionStorage.removeItem(KEY);

// The middle part of a token is readable: { sub, sid, exp, ... }
function contentOf(token) {
  try {
    return JSON.parse(atob(token.split(".")[1].replaceAll("-", "+").replaceAll("_", "/")));
  } catch {
    return {};
  }
}

const isFresh = (token) => contentOf(token).exp * 1000 > Date.now() + 30_000;

async function fetchToken() {
  const { data } = await authClient.token();
  if (data?.token) sessionStorage.setItem(KEY, data.token);
  else clearToken();
  return data?.token ?? null;
}

// Requests at the same moment share one new token
let waiting;
export const renewToken = () =>
  (waiting ??= fetchToken().finally(() => {
    waiting = undefined;
  }));

// For every request to the server. A visitor has no token.
export function getToken() {
  const token = readToken();
  return token && !isFresh(token) ? renewToken() : token;
}

// After a login: make sure the token belongs to this login
export async function prepareToken(sessionId) {
  const token = readToken();
  if (!token || !isFresh(token) || contentOf(token).sid !== sessionId) await renewToken();
}
