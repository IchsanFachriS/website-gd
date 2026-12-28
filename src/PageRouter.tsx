import { lazy } from "react";
import { GROUP_PREFIX } from "@/config/researchGroups";
import { GenericPage } from "@/components/shared/GenericPage";

// Tiap halaman menjadi file JavaScript sendiri, diunduh hanya saat halamannya dibuka.
const HomePage = lazy(() => import("@/pages/home/HomePage").then((m) => ({ default: m.HomePage })));
const WhatIsGeodesyPage = lazy(() => import("@/pages/profile/WhatIsGeodesyPage").then((m) => ({ default: m.WhatIsGeodesyPage })));
const OurHistoryPage = lazy(() => import("@/pages/profile/OurHistoryPage").then((m) => ({ default: m.OurHistoryPage })));
const VisionMissionPage = lazy(() => import("@/pages/profile/VisionMissionPage").then((m) => ({ default: m.VisionMissionPage })));
const AcademicsPage = lazy(() => import("@/pages/academics/AcademicsPage").then((m) => ({ default: m.AcademicsPage })));
const UndergraduatePage = lazy(() => import("@/pages/academics/UndergraduatePage").then((m) => ({ default: m.UndergraduatePage })));
const InternationalUndergraduatePage = lazy(() => import("@/pages/academics/InternationalUndergraduatePage").then((m) => ({ default: m.InternationalUndergraduatePage })));
const MasterPage = lazy(() => import("@/pages/academics/MasterPage").then((m) => ({ default: m.MasterPage })));
const DoctoralPage = lazy(() => import("@/pages/academics/DoctoralPage").then((m) => ({ default: m.DoctoralPage })));
const ProfessionalPage = lazy(() => import("@/pages/academics/ProfessionalPage").then((m) => ({ default: m.ProfessionalPage })));
const ResearchPage = lazy(() => import("@/pages/research/ResearchPage").then((m) => ({ default: m.ResearchPage })));
const ResearchGroupsPage = lazy(() => import("@/pages/research/ResearchGroupsPage").then((m) => ({ default: m.ResearchGroupsPage })));
const ResearchGroupDetailPage = lazy(() => import("@/pages/research/ResearchGroupDetailPage").then((m) => ({ default: m.ResearchGroupDetailPage })));
const CommunityServicesPage = lazy(() => import("@/pages/research/CommunityServicesPage").then((m) => ({ default: m.CommunityServicesPage })));
const LaboratoriesPage = lazy(() => import("@/pages/research/LaboratoriesPage").then((m) => ({ default: m.LaboratoriesPage })));
const StudentAffairsPage = lazy(() => import("@/pages/student-affairs/StudentAffairsPage").then((m) => ({ default: m.StudentAffairsPage })));
const AchievementsPage = lazy(() => import("@/pages/student-affairs/AchievementsPage").then((m) => ({ default: m.AchievementsPage })));
const ScholarshipsPage = lazy(() => import("@/pages/student-affairs/ScholarshipsPage").then((m) => ({ default: m.ScholarshipsPage })));
const ContactPage = lazy(() => import("@/pages/contact/ContactPage").then((m) => ({ default: m.ContactPage })));

/** Menentukan komponen untuk tiap kunci halaman. GenericPage = halaman "coming soon". */
export function PageRouter({
  page,
  onNavigate,
}: {
  page: string;
  onNavigate: (page: string) => void;
}) {
  if (page.startsWith(GROUP_PREFIX)) return <ResearchGroupDetailPage page={page} onNavigate={onNavigate} />;

  switch (page) {
    case "home":
    case "profile":
      return <HomePage onNavigate={onNavigate} />;

    case "what-is-geodesy-&-geomatics":
    case "what-is-geodesy-geomatics":
    case "what-is-geodesy-&-geomatics?":
    case "what-is-geodesy":
      return <WhatIsGeodesyPage onNavigate={onNavigate} />;

    case "our-history":
      return <OurHistoryPage onNavigate={onNavigate} />;

    case "vision-&-mission":
    case "vision-mission":
      return <VisionMissionPage onNavigate={onNavigate} />;

    case "academics":
      return <AcademicsPage onNavigate={onNavigate} />;

    case "undergraduate-program-(s1)":
    case "undergraduate-program-s1":
    case "undergraduate-s1":
      return <UndergraduatePage onNavigate={onNavigate} />;

    case "master-program-(s2)":
    case "master-program-s2":
    case "master-s2":
      return <MasterPage onNavigate={onNavigate} />;

    case "doctoral-program-(s3)":
    case "doctoral-program-s3":
    case "doctoral-s3":
      return <DoctoralPage onNavigate={onNavigate} />;

    case "professional-program":
    case "professional":
      return <ProfessionalPage onNavigate={onNavigate} />;

    case "iup":
    case "international-undergraduate-program":
    case "international-undergraduate":
      return <InternationalUndergraduatePage onNavigate={onNavigate} />;

    case "research":
      return <ResearchPage onNavigate={onNavigate} />;

    case "research-groups":
      return <ResearchGroupsPage onNavigate={onNavigate} />;

    case "community-services":
      return <CommunityServicesPage onNavigate={onNavigate} />;

    case "publications":
      return (
        <GenericPage title="Publications" parent="Research" onNavigate={onNavigate} />
      );

    case "laboratories":
      return <LaboratoriesPage onNavigate={onNavigate} />;

    case "collaboration":
      return (
        <GenericPage title="Collaboration" parent="Research" onNavigate={onNavigate} />
      );

    case "student-affairs":
      return <StudentAffairsPage onNavigate={onNavigate} />;

    case "student-organizations":
      return (
        <GenericPage title="Student Organizations" parent="Student Affairs" onNavigate={onNavigate} />
      );

    case "scholarships":
      return <ScholarshipsPage onNavigate={onNavigate} />;

    case "student-achievements":
    case "students-achievements":
      return (
        <AchievementsPage onNavigate={onNavigate} />
      );

    case "student-activities":
    case "students-activities":
      return (
        <GenericPage title="Student Activities" parent="Student Affairs" onNavigate={onNavigate} />
      );

    case "student-data":
    case "students-data":
      return (
        <GenericPage title="Student Data" parent="Student Affairs" onNavigate={onNavigate} />
      );

    case "announcements":
      return (
        <GenericPage title="Announcements" parent="Student Affairs" onNavigate={onNavigate} />
      );

    case "career-&-alumni":
    case "career-alumni":
      return (
        <GenericPage title="Career & Alumni" parent="Student Affairs" onNavigate={onNavigate} />
      );

    case "student-facilities":
      return (
        <GenericPage title="Student Facilities" parent="Student Affairs" onNavigate={onNavigate} />
      );

    case "contact-us":
    case "contact":
      return <ContactPage onNavigate={onNavigate} />;

    default:
      return <HomePage onNavigate={onNavigate} />;
  }
}
