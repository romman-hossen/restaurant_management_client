import bangla from "@/lib/bangla";

// The language of the whole website. LanguageProvider changes it and then draws
// every page again, so t() can be used anywhere.
let language = "en";

export const setLanguage = (value) => {
  language = value;
};

// English month names or Bangla ones, always with the digits 0-9
export const dateLocale = () => (language === "bn" ? "bn-BD-u-nu-latn" : "en-GB");

// t("Delete {0}?", "Pizza"). A text without a translation stays English.
export function t(text, ...values) {
  if (typeof text !== "string") return text;

  const found = (language === "bn" && Object.hasOwn(bangla, text) && bangla[text]) || text;
  return found.replace(/\{(\d)\}/g, (_, index) => values[index]);
}
