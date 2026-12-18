// The login is kept in the browser as { token, user }.
const KEY = "session";
export const SESSION_ENDED = "session-ended";

export function readSession() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export const writeSession = (session) => localStorage.setItem(KEY, JSON.stringify(session));

export function clearSession() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(SESSION_ENDED));
}
