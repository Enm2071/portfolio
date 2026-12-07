// Work history, transcribed from the CV in
// public/assets/Ernesto_Nuñez_Marrero_-_Full_Stack_Senior_Developer.pdf.
// Dates are ISO months so they can be formatted per locale; role and
// summary text live in src/i18n/ui.ts under `${i18nKey}_role` /
// `${i18nKey}_summary`. Keep this in sync with the CV when it changes.
export interface Role {
  i18nKey: string;
  company: string | { es: string; en: string };
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, omitted = present
}

// Listed in CV order; the About page renders them most recent first
// (current role, then by end date) via `experienceByRecency` below.
export const experience: Role[] = [
  { i18nKey: "exp_thryv", company: "Thryv", start: "2023-03" },
  { i18nKey: "exp_immunotec", company: "Immunotec", start: "2024-03", end: "2024-12" },
  { i18nKey: "exp_pulseara", company: "Pulseara", start: "2023-01", end: "2025-01" },
  { i18nKey: "exp_epam", company: "EPAM", start: "2022-07", end: "2023-02" },
  { i18nKey: "exp_bairesdev", company: "BairesDev", start: "2022-02", end: "2023-03" },
  { i18nKey: "exp_endurance", company: "Endurance International Group", start: "2021-06", end: "2022-06" },
  { i18nKey: "exp_tiecode", company: "TieCode", start: "2021-04", end: "2021-11" },
  { i18nKey: "exp_softimatic", company: "Softimatic", start: "2021-01", end: "2021-06" },
  {
    i18nKey: "exp_mopc",
    company: {
      es: "Ministerio de Obras Públicas y Comunicaciones",
      en: "Ministry of Public Works and Communications",
    },
    start: "2018-02",
    end: "2021-01",
  },
];

export const experienceByRecency = [...experience].sort(
  (a, b) => (b.end ?? "9999-12").localeCompare(a.end ?? "9999-12") || b.start.localeCompare(a.start),
);

export const companyName = (role: Role, lang: string) =>
  typeof role.company === "string" ? role.company : role.company[lang === "es" ? "es" : "en"];

export function formatMonth(iso: string, lang: string): string {
  const [year, month] = iso.split("-").map(Number);
  const label = new Intl.DateTimeFormat(lang === "es" ? "es-DO" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
  return label.replace(".", "");
}
