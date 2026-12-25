import { pageUrl } from "@/utils/basePath";

/** Kunci halaman -> alamat URL. Beberapa kunci adalah alias untuk halaman yang sama. */
const PAGE_URL_MAP: Record<string, string> = {
  "home":                    "",
  "profile":                 "",
  "what-is-geodesy":         "what-is-geodesy",
  "our-history":             "our-history",
  "vision-mission":          "vision-mission",
  "vision-&-mission":        "vision-mission",
  "academics":               "academics",
  "undergraduate-s1":        "academics/undergraduate-s1",
  "master-s2":               "academics/master-s2",
  "doctoral-s3":             "academics/doctoral-s3",
  "professional":            "academics/professional",
  "iup":                     "academics/iup",
  "international-undergraduate-program": "academics/iup",
  "international-undergraduate": "academics/iup",
  "research":                "research",
  "research-groups":         "research/research-groups",
  "community-services":      "research/community-services",
  "publications":            "research/publications",
  "laboratories":            "research/laboratories",
  "collaboration":           "research/collaboration",
  "student-affairs":         "student-affairs",
  "student-organizations":   "student-affairs/student-organizations",
  "scholarships":            "student-affairs/scholarships",
  "student-achievements":    "student-affairs/student-achievements",
  "students-achievements":   "student-affairs/student-achievements",
  "student-activities":      "student-affairs/student-activities",
  "students-activities":     "student-affairs/student-activities",
  "student-data":            "student-affairs/student-data",
  "students-data":           "student-affairs/student-data",
  "announcements":           "student-affairs/announcements",
  "career-alumni":           "student-affairs/career-alumni",
  "career-&-alumni":         "student-affairs/career-alumni",
  "student-facilities":      "student-affairs/student-facilities",
  "contact-us":              "contact-us",
  "contact":                 "contact-us",
};

export function getUrlForPage(page: string): string {
  const path = PAGE_URL_MAP[page];
  if (path !== undefined) return pageUrl(path);
  return pageUrl(page);
}
