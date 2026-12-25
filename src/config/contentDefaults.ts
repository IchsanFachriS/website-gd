// Isi bawaan situs untuk panel admin, ditulis ke content-defaults.json saat build.
import en from "@/i18n/en";
import id from "@/i18n/id";
import { achievementsFor } from "@/pages/student-affairs/achievementsBaseline";
import { setPath, withSiteContent } from "./siteContent";

export function getContentDefaults() {
  const build = (dict: Record<string, unknown>, lang: "en" | "id") =>
    setPath(withSiteContent(dict, lang), "site.achievements", achievementsFor(lang));
  return { en: build(en, "en"), id: build(id, "id") };
}
