// src/i18n/utils.ts
import { ui, defaultLang } from "./ui";

export type Lang = keyof typeof ui;

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

/** The same page in the other language (both trees mirror each other 1:1). */
export function alternateLangPath(url: URL): { lang: Lang; href: string } {
  const current = getLangFromUrl(url);
  const other: Lang = current === "es" ? "en" : "es";
  const rest = url.pathname.replace(/^\/(es|en)(?=\/|$)/, "") || "/";
  return { lang: other, href: `/${other}${rest}` };
}
