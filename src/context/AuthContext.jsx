"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { showAfterReload, showError } from "@/lib/notify";
import { clearToken, LOGIN_ENDED, prepareToken } from "@/lib/token";

// A "context" lets every component read the logged in user.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { data, isPending, refetch } = authClient.useSession();
  const sessionId = data?.session.id;
  const userId = data?.user.id;
  // The user that the saved token belongs to
  const [readyFor, setReadyFor] = useState(null);

  useEffect(() => {
    if (isPending) return;
    if (!sessionId) {
      clearToken();
      return;
    }

    let current = true;
    prepareToken(sessionId)
      .catch(() => {}) // the next request tries again
      .then(() => current && setReadyFor(userId));
    return () => {
      current = false;
    };
  }, [sessionId, userId, isPending]);

  // The restaurant server refused the token: look again who is logged in
  useEffect(() => {
    const check = () => refetch();
    window.addEventListener(LOGIN_ENDED, check);
    return () => window.removeEventListener(LOGIN_ENDED, check);
  }, [refetch]);

  // undefined: not known yet, null: nobody is logged in
  let user;
  if (!isPending) user = data ? undefined : null;
  if (userId && readyFor === userId) user = data.user;

  async function logout() {
    const { error } = await authClient.signOut();
    if (error) {
      showError("Cannot reach the server. Please try again.");
      return;
    }
    clearToken();
    showAfterReload("You are logged out.");
    // A full page load, so no page that needs a login stays open or remembered
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/");
  }

  return (
    <AuthContext.Provider value={{ user, refresh: refetch, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
