// ============================================================
// achievementsApi.ts — client for the PHP/MySQL backend that
// powers the admin-editable "Student Achievements" content.
//
// Configure the backend URL via the VITE_API_BASE_URL env var
// (see .env.example). In production this should point at the
// same domain where /server/api was deployed via cPanel, e.g.
//   VITE_API_BASE_URL=https://gd.fitb.itb.ac.id/server/api
// ============================================================

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ||
  "/server/api";

export interface Achievement {
  id: number;
  title: { en: string; id: string };
  description: { en: string | null; id: string | null };
  studentName: string;
  studentNim: string | null;
  category: string;
  level: "International" | "National" | "Regional" | "Institutional";
  achievementDate: string; // YYYY-MM-DD
  imageUrl: string | null;
  sourceUrl: string | null;
  isPublished: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

interface ListResponse {
  data: Achievement[];
  count: number;
}

interface ErrorResponse {
  error: string;
  details?: Record<string, string>;
}

/**
 * Fetches the published list of student achievements from the
 * backend. Returns an empty array (rather than throwing) if the
 * backend is unreachable or not yet deployed, so the public page
 * degrades gracefully instead of crashing.
 */
export async function fetchAchievements(params?: {
  category?: string;
  level?: string;
}): Promise<Achievement[]> {
  try {
    const qs = new URLSearchParams();
    if (params?.category) qs.set("category", params.category);
    if (params?.level) qs.set("level", params.level);
    const url = `${API_BASE}/achievements.php${qs.toString() ? `?${qs}` : ""}`;

    const res = await fetch(url, { credentials: "omit" });
    if (!res.ok) {
      console.warn("[achievementsApi] fetch failed:", res.status, res.statusText);
      return [];
    }
    const json = (await res.json()) as ListResponse | ErrorResponse;
    if ("error" in json) {
      console.warn("[achievementsApi] API error:", json.error);
      return [];
    }
    return json.data;
  } catch (err) {
    // Network error, backend not deployed yet, CORS misconfig, etc.
    // We swallow this so the public site still renders (with an
    // empty-state message) instead of showing a broken page.
    console.warn("[achievementsApi] network error:", err);
    return [];
  }
}

export const ACHIEVEMENT_CATEGORIES = [
  "Competition",
  "Award",
  "Publication",
  "Scholarship",
  "Exchange",
] as const;

export const ACHIEVEMENT_LEVELS = [
  "International",
  "National",
  "Regional",
  "Institutional",
] as const;
