"use client";

import { Fragment, useEffect, useState } from "react";
import { getData } from "@/lib/api";
import { setLanguage } from "@/lib/text";

const LANGUAGE = "language";
const THEME = "theme";

// The next page load starts with this look
export function rememberLook({ language, theme }) {
  localStorage.setItem(LANGUAGE, language);
  localStorage.setItem(THEME, theme);
}

// The site is dark unless an admin picked "light"
const applyTheme = (theme) =>
  document.documentElement.classList.toggle("dark", theme !== "light");

// An admin picks the language and the colours on the Settings page. They are
// remembered here, so the next visit does not have to wait for the server.
export default function LookProvider({ children }) {
  const [language, setShown] = useState("en");

  useEffect(() => {
    const apply = (value, theme) => {
      setLanguage(value);
      setShown(value);
      document.documentElement.lang = value;
      applyTheme(theme);
    };

    apply(localStorage.getItem(LANGUAGE) === "bn" ? "bn" : "en", localStorage.getItem(THEME));
    getData("/settings")
      .then((settings) => {
        rememberLook(settings);
        // Drawing again would empty a form that somebody is filling in
        const typing = document.activeElement?.matches("input, textarea, select");
        if (!typing) apply(settings.language, settings.theme);
      })
      .catch(() => {}); // keep the remembered look
  }, []);

  // A new key draws everything again in the new language
  return <Fragment key={language}>{children}</Fragment>;
}
