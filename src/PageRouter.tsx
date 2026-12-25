import { HomePage } from "@/pages/home/HomePage";
import { WhatIsGeodesyPage, OurHistoryPage, VisionMissionPage } from "@/pages/profile";
import {
  AcademicsPage,
  UndergraduatePage,
  InternationalUndergraduatePage,
  MasterPage,
  DoctoralPage,
} from "@/pages/academics";
import { ResearchPage } from "@/pages/research/ResearchPage";
import { ResearchGroupsPage } from "@/pages/research/ResearchGroupsPage";
import { StudentAffairsPage } from "@/pages/student-affairs/StudentAffairsPage";
import { AchievementsPage } from "@/pages/student-affairs/AchievementsPage";
import { ContactPage } from "@/pages/contact/ContactPage";
import { GenericPage } from "@/components/shared/GenericPage";

/** Menentukan komponen untuk tiap kunci halaman. GenericPage = halaman "coming soon". */
export function PageRouter({
  page,
  onNavigate,
}: {
  page: string;
  onNavigate: (page: string) => void;
}) {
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
      return (
        <GenericPage title="Professional Program" parent="Academics" onNavigate={onNavigate} />
      );

    case "iup":
    case "international-undergraduate-program":
    case "international-undergraduate":
      return <InternationalUndergraduatePage onNavigate={onNavigate} />;

    case "research":
      return <ResearchPage onNavigate={onNavigate} />;

    case "research-groups":
      return <ResearchGroupsPage onNavigate={onNavigate} />;

    case "community-services":
      return (
        <GenericPage title="Community Services" parent="Research" onNavigate={onNavigate} />
      );

    case "publications":
      return (
        <GenericPage title="Publications" parent="Research" onNavigate={onNavigate} />
      );

    case "laboratories":
      return (
        <GenericPage title="Laboratories" parent="Research" onNavigate={onNavigate} />
      );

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
      return (
        <GenericPage title="Scholarships" parent="Student Affairs" onNavigate={onNavigate} />
      );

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
