"use client";

import { Fragment, useEffect, useState } from "react";
import { getData } from "@/lib/api";
import { setLanguage } from "@/lib/text";

const KEY = "language";

// An admin picks the language on the Settings page. It is remembered here, so
// the next visit does not have to wait for the server.
export default function LanguageProvider({ children }) {
  const [language, setShown] = useState("en");

  useEffect(() => {
    const apply = (value) => {
      setLanguage(value);
      setShown(value);
      document.documentElement.lang = value;
    };

    apply(localStorage.getItem(KEY) === "bn" ? "bn" : "en");
    getData("/settings")
      .then((settings) => {
        localStorage.setItem(KEY, settings.language);
        apply(settings.language);
      })
      .catch(() => {}); // keep the remembered language
  }, []);

  // A new key draws everything again in the new language
  return <Fragment key={language}>{children}</Fragment>;
}
