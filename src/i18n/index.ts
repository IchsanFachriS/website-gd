// ============================================================
// i18n/index.ts  — re-exports only, no logic here
// ============================================================

export { LanguageProvider, useLanguage } from "./LanguageContext";

import en from "./en";
import id from "./id";

export const translations = { en, id } as const;
export type Language = keyof typeof translations;
