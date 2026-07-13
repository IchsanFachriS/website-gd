// src/utils/researchGroupsApi.ts
// Fetches research group data from the PHP/MySQL backend.
// Returns null on network error → component falls back to i18n data.

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ||
  "/server/api";

export interface ResearchLecturer {
  id: number;
  name: string;
  imagePath: string | null;
  displayOrder: number;
}

export interface FocusArea {
  en: string;
  id: string;
}

export interface ResearchGroupData {
  id: number;
  slug: string;
  abbr: string;
  nameId: string;
  fullName: { en: string; id: string };
  intro: { en: string; id: string };
  focusAreas: FocusArea[];
  lecturers: ResearchLecturer[];
  displayOrder: number;
  isPublished: boolean;
}

export async function fetchResearchGroups(): Promise<ResearchGroupData[] | null> {
  try {
    const res = await fetch(`${API_BASE}/research_groups.php`, { credentials: "omit" });
    if (!res.ok) {
      console.warn("[researchGroupsApi] fetch failed:", res.status);
      return null;
    }
    const json = await res.json();
    if ("error" in json) {
      console.warn("[researchGroupsApi] API error:", json.error);
      return null;
    }
    return json.data as ResearchGroupData[];
  } catch (err) {
    console.warn("[researchGroupsApi] network error:", err);
    return null;
  }
}
