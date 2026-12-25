import type { NavItem } from "@/types";

/** Menu utama. Teksnya diambil dari bagian "nav" di src/i18n/en.ts dan id.ts. */
export function getNavItems(t: (key: string) => string): NavItem[] {
  return [
    {
      label: t("nav.profile"),
      href: "#profile",
      path: "profile",
      children: [
        { label: t("nav.whatIsGeodesy"),   href: "#what-is",       path: "what-is-geodesy" },
        { label: t("nav.ourHistory"),       href: "#history",        path: "our-history" },
        { label: t("nav.visionMission"),    href: "#vision-mission", path: "vision-mission" },
      ],
    },
    {
      label: t("nav.academics"),
      href: "#academics",
      path: "academics",
      children: [
        { label: t("nav.undergraduateS1"), href: "#s1",           path: "undergraduate-s1" },
        { label: t("nav.masterS2"),        href: "#s2",           path: "master-s2" },
        { label: t("nav.doctoralS3"),      href: "#s3",           path: "doctoral-s3" },
        { label: t("nav.professional"),    href: "#professional", path: "professional" },
        { label: t("nav.iup"),             href: "#iup",          path: "iup" },
      ],
    },
    {
      label: t("nav.research"),
      href: "#research",
      path: "research",
      children: [
        { label: t("nav.researchGroups"),    href: "#research-groups",    path: "research-groups" },
        { label: t("nav.communityServices"), href: "#community-services", path: "community-services" },
        { label: t("nav.laboratories"),      href: "#labs",               path: "laboratories" },
        { label: t("nav.collaboration"),     href: "#collaboration",      path: "collaboration" },
      ],
    },
    {
      label: t("nav.studentAffairs"),
      href: "#student-affairs",
      path: "student-affairs",
      children: [
        { label: t("nav.scholarships"),         href: "#scholarships",  path: "scholarships" },
        { label: t("nav.studentAchievements"),  href: "#achievements",  path: "student-achievements" },
        { label: t("nav.studentActivities"),    href: "#activities",    path: "student-activities" },
        { label: t("nav.studentData"),          href: "#data",          path: "student-data" },
      ],
    },
    { label: t("nav.contactUs"), href: "#contact", path: "contact-us" },
  ];
}
