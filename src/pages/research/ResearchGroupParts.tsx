// Data dan bagian yang dipakai bersama oleh daftar kelompok keahlian, halaman kelompok, dan halaman dosen.
import { startTransition, useEffect, useMemo, useState } from "react";
import { PageLink } from "@/components/shared/PageLink";
import { knownGroups, lecturerKey, plainName } from "@/config/researchGroups";
import { useLanguage } from "@/i18n";
import { fetchResearchGroups } from "@/services/researchGroupsApi";
import { imgUrl } from "@/utils/basePath";

export interface Lecturer { name: string; image: string }
export interface ResearchGroup {
  slug: string; nameId: string;
  fullName: string; intro: string;
  focus: string[]; lecturers: Lecturer[];
}

/** Data yang sudah ada di halaman langsung dipakai, lalu diperbarui dari server admin. */
export function useResearchGroups(): ResearchGroup[] {
  const { t, tr, lang } = useLanguage();
  const [data, setData] = useState(knownGroups);

  useEffect(() => {
    let active = true;
    fetchResearchGroups().then((fresh) => {
      if (!fresh?.length) return;
      globalThis.gdGroups = fresh;
      if (active) startTransition(() => setData((now) => (JSON.stringify(now) === JSON.stringify(fresh) ? now : fresh)));
    });
    return () => { active = false; };
  }, []);

  return useMemo(() => data.map((g) => ({
    slug: g.slug,
    nameId: g.nameId,
    fullName: g.fullName ? g.fullName[lang] || g.fullName.en : t(`research.groups_page.groups.${g.slug}.fullName`),
    intro: g.intro ? g.intro[lang] || g.intro.en : t(`research.groups_page.groups.${g.slug}.intro`),
    focus: g.focusAreas ? g.focusAreas.map((f) => f[lang] || f.en) : tr<string[]>(`research.groups_page.groups.${g.slug}.focus`, []),
    lecturers: g.lecturers.map((l) => ({ name: l.name, image: l.imagePath ?? "" })),
  })), [data, lang, t, tr]);
}

// ── Lecturer Card ─────────────────────────────────────────────
export function LecturerPhoto({ lecturer }: { lecturer: Lecturer }) {
  const [imgError, setImgError] = useState(false);

  const initials = plainName(lecturer.name)
    .split(" ")
    .filter((w) => w.match(/^[A-Z]/))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  // Resolve image URL: uploaded paths (server/uploads/...) need /prefix;
  // existing img/ paths use imgUrl(); empty paths show initials.
  const resolvedImg = lecturer.image
    ? (lecturer.image.startsWith("http")
        ? lecturer.image
        : lecturer.image.startsWith("server/")
          ? "/" + lecturer.image
          : imgUrl(lecturer.image))
    : null;

  return (
    <div className="rg-lecturer-photo">
      {resolvedImg && !imgError ? (
        <img
          src={resolvedImg}
          alt={lecturer.name}
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="rg-lecturer-initials">{initials || "–"}</div>
      )}
    </div>
  );
}

export function LecturerGrid({ group, lecturers, onNavigate }: {
  group: ResearchGroup; lecturers: Lecturer[]; onNavigate: (page: string) => void;
}) {
  return (
    <div className="rg-lecturers-grid">
      {lecturers.map((lec, i) => {
        const page = lecturerKey(group, lec.name);
        return (
          <PageLink key={`${lec.name}-${i}`} page={page} onGo={() => onNavigate(page)} className="rg-lecturer-card">
            <LecturerPhoto lecturer={lec} />
            <p className="rg-lecturer-name">{lec.name}</p>
          </PageLink>
        );
      })}
    </div>
  );
}

export function FocusList({ items }: { items: string[] }) {
  return (
    <ul className="rg-focus-list">
      {items.map((f, i) => (
        <li key={i} className="rg-focus-item">
          <span className="rg-focus-bullet" aria-hidden="true" />
          {f}
        </li>
      ))}
    </ul>
  );
}
