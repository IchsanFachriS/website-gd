export { LanguageProvider, useLanguage } from "./LanguageContext";
export type { Lang } from "./LanguageContext";
import en from "./en";
import id from "./id";

export const translations = { en, id } as const;