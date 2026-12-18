"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getData, postData } from "@/lib/api";
import { clearSession, readSession, SESSION_ENDED, writeSession } from "@/lib/session";

// A "context" lets every component read the logged in user.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // undefined: not known yet, null: nobody is logged in
  const [user, setUser] = useState(undefined);

  // After login, sign up or a new password: { user, token }
  const startSession = useCallback((session) => {
    writeSession(session);
    setUser(session.user);
  }, []);

  const updateUser = useCallback((newUser) => {
    const session = readSession();
    if (!session) return; // logged out in the meantime
    writeSession({ ...session, user: newUser });
    setUser(newUser);
  }, []);

  // When the page opens, check if somebody was logged in before
  useEffect(() => {
    const handleEnd = () => setUser(null);
    // Somebody logged in or out in another tab
    const handleOtherTab = () => setUser(readSession()?.user ?? null);
    window.addEventListener(SESSION_ENDED, handleEnd);
    window.addEventListener("storage", handleOtherTab);

    const session = readSession();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUser(session?.user ?? null);
    // The role may have changed since the last visit
    if (session) getData("/auth/me").then(updateUser).catch(() => {});

    return () => {
      window.removeEventListener(SESSION_ENDED, handleEnd);
      window.removeEventListener("storage", handleOtherTab);
    };
  }, [updateUser]);

  async function logout() {
    // Log out here even if the server cannot be reached
    await postData("/auth/logout").catch(() => {});
    clearSession();
  }

  return (
    <AuthContext.Provider value={{ user, startSession, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
