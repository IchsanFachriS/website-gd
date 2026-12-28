// ============================================================
// shared/ProgramParts.tsx
// Bagian yang dipakai bersama oleh halaman S1, S2, dan S3:
// ringkasan program, tabel mata kuliah, semester buka-tutup, dan pendaftaran.
// Gayanya di src/styles/19-program.css.
// ============================================================
import { useState } from "react";
import type { ReactNode } from "react";
import { useLanguage } from "@/i18n";

export interface Course {
  code: string;
  name: string;
  credits: number;
  notes?: number[];
  category?: string;
}

const sumCredits = (courses: Course[]) => courses.reduce((s, c) => s + c.credits, 0);

export function ProgramStats({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className={`prog-stats prog-stats--${items.length}`}>
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CourseTable({ courses, total, dark }: { courses: Course[]; total?: boolean; dark?: boolean }) {
  const { t } = useLanguage();
  const hasCategory = courses.some((c) => c.category);
  return (
    <table className={`prog-table${dark ? " prog-table--dark" : ""}`}>
      <thead>
        <tr>
          <th scope="col">{t("academics.tableLabels.code")}</th>
          <th scope="col">{t("academics.tableLabels.course")}</th>
          {hasCategory && <th scope="col" className="prog-table-cat">{t("academics.master.categoryHeader")}</th>}
          <th scope="col">{t("academics.tableLabels.credits")}</th>
        </tr>
      </thead>
      <tbody>
        {courses.map((c, i) => (
          <tr key={`${c.code}-${i}`}>
            <td>{c.code}</td>
            <td>
              {c.name}
              {c.notes && c.notes.length > 0 && <sup>{c.notes.map((n) => `[${n}]`).join("")}</sup>}
              {c.category && <span className="prog-cat-small">{c.category}</span>}
            </td>
            {hasCategory && <td className="prog-table-cat">{c.category}</td>}
            <td>{c.credits}</td>
          </tr>
        ))}
      </tbody>
      {total && (
        <tfoot>
          <tr>
            <th scope="row" colSpan={hasCategory ? 3 : 2}>{t("academics.tableLabels.total")}</th>
            <td>{sumCredits(courses)}</td>
          </tr>
        </tfoot>
      )}
    </table>
  );
}

export function Chevron() {
  return (
    <svg className="prog-chevron" viewBox="0 0 12 8" fill="none" aria-hidden="true">
      <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SemesterAccordion({
  semester,
  courses,
  tag,
  total,
  defaultOpen = false,
}: {
  semester: number;
  courses: Course[];
  tag?: string;
  total?: boolean;
  defaultOpen?: boolean;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="prog-acc">
      <button className="prog-acc-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="prog-num" aria-hidden="true">{semester}</span>
        <span className="prog-acc-name">
          {t("academics.tableLabels.semester")} {semester}
          {tag && <span className="prog-tag">{tag}</span>}
        </span>
        <span className="prog-acc-credits">{sumCredits(courses)} {t("academics.tableLabels.credits")}</span>
        <Chevron />
      </button>
      <div hidden={!open}><CourseTable courses={courses} total={total} /></div>
    </div>
  );
}

export function ProgramAdmission({
  body,
  children,
  portal,
  aside,
}: {
  body: ReactNode;
  children: ReactNode;
  portal: { kicker: string; title: string; body: string; button: string; href: string };
  aside?: ReactNode;
}) {
  return (
    <div className="prog-admission">
      <div>
        <p className="prog-text">{body}</p>
        {children}
      </div>
      <div className="prog-side">
        <div className="prog-portal">
          <p className="prog-portal-kicker">{portal.kicker}</p>
          <h3>{portal.title}</h3>
          <p>{portal.body}</p>
          <a href={portal.href} target="_blank" rel="noreferrer" className="gd-btn gd-btn--primary">
            {portal.button}
          </a>
        </div>
        {aside}
      </div>
    </div>
  );
}

export function RequirementList({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="prog-reqs">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function BackToAcademics({ onNavigate, alt }: { onNavigate: (page: string) => void; alt?: boolean }) {
  const { t } = useLanguage();
  return (
    <div className={`prog-back${alt ? " prog-back--alt" : ""}`}>
      <div className="gd-container">
        <button className="gd-btn gd-btn--outline" onClick={() => onNavigate("academics")}>
          {t("academics.tableLabels.backToAcademics")}
        </button>
      </div>
    </div>
  );
}
