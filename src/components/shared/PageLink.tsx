import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { getUrlForPage } from "@/config/routes";
import { useLanguage } from "@/i18n";

interface PageLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  page: string;
  onGo: () => void;
}

/**
 * Tautan antarhalaman. Memakai <a href> asli supaya bisa diikuti Google dan dibuka di tab baru,
 * tetapi klik biasa tetap berpindah halaman tanpa memuat ulang.
 */
export function PageLink({ page, onGo, className = "", children, ...rest }: PageLinkProps) {
  useLanguage(); // alamatnya ikut berganti saat bahasa diganti
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onGo();
  };
  return (
    <a {...rest} href={getUrlForPage(page)} className={`gd-pagelink ${className}`.trim()} onClick={handleClick}>
      {/* Tautan teks biasa mendapat garis bergerak saat hover */}
      {typeof children === "string" && !className ? <span className="gd-line">{children}</span> : children}
    </a>
  );
}
