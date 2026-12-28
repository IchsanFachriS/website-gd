// Kelompok keahlian dan dosen: data bawaan, alamat halamannya, dan pencariannya.
// Dipakai halaman (src/pages/research) dan SEO (src/config/seo.ts).
import type { ResearchGroupData } from "@/services/researchGroupsApi";

declare global {
  /** Data dari admin, ditanam ke HTML saat build atau diisi setelah diunduh di browser. */
  // eslint-disable-next-line no-var
  var gdGroups: ResearchGroupData[] | null | undefined;
}

export interface GroupLecturer { name: string; imagePath: string | null }
/** Data bawaan tidak punya fullName, intro, dan focusAreas: teksnya diambil dari kamus i18n. */
export type KnownGroup = { slug: string; nameId: string; lecturers: GroupLecturer[] } &
  Partial<Pick<ResearchGroupData, "fullName" | "intro" | "focusAreas">>;

/** Dipakai kalau server admin tidak bisa dihubungi. */
const DEFAULT_GROUPS: KnownGroup[] = [
  {
    slug: "srig", nameId: "Sains Rekayasa dan Inovasi Geodesi",
    lecturers: [
      { name: "Prof. Ir. Hasanuddin Zainal Abidin, M.Sc., Ph.D.", imagePath: "img/kk/dosen-srig/srig-1.png" },
      { name: "Dr. Ir. Wedyanto, M.Sc.", imagePath: "img/kk/dosen-srig/srig-2.png" },
      { name: "Dr.techn. Dudy Darmawan Wijaya, S.T., M.Sc.", imagePath: "img/kk/dosen-srig/srig-3.png" },
      { name: "Ir. Agustinus Bambang Setyadji, M.Si., D.Sc.", imagePath: "img/kk/dosen-srig/srig-4.png" },
      { name: "Dr. Ir. Dina Anggreni Sarsito, S.T., M.Si", imagePath: "img/kk/dosen-srig/srig-5.png" },
      { name: "Dr. Heri Andreas, S.T., M.T.", imagePath: "img/kk/dosen-srig/srig-6.png" },
      { name: "Dr. Zamzam Akhmad Jamaluddin Tanuwijaya, M.Si.", imagePath: "img/kk/dosen-srig/srig-7.png" },
      { name: "Dr. Irwan Gumilar, S.T., M.Si.", imagePath: "img/kk/dosen-srig/srig-8.png" },
      { name: "Dr. Ir. Vera Sadarviana, M.T.", imagePath: "img/kk/dosen-srig/srig-9.png" },
      { name: "Dr. Teguh Purnama Sidiq, S.T., M.T.", imagePath: "img/kk/dosen-srig/srig-10.png" },
      { name: "Dr.techn. Dhota Pradipta, S.T., M.T.", imagePath: "img/kk/dosen-srig/srig-11.png" },
      { name: "Brian Bramanto, S.T., M.T., Ph.D.", imagePath: "img/kk/dosen-srig/srig-12.png" },
    ],
  },
  {
    slug: "stig", nameId: "Sains dan Teknologi Informasi Geografis",
    lecturers: [
      { name: "Prof. Ir. Ketut Wikantika, M.Eng., Ph.D.", imagePath: "img/kk/dosen-stig/Pa Ketut.jpg" },
      { name: "Prof. Dr. Albertus Deliar, S.T., M.T.", imagePath: "img/kk/dosen-stig/Pa Albert.jpg" },
      { name: "Dr. Akhmad Riqqi, M.Si.", imagePath: "img/kk/dosen-stig/Pa Riqqi.jpg" },
      { name: "Dr. Riantini Virtriana, S.T., M.T.", imagePath: "img/kk/dosen-stig/Bu Rian.jpg" },
      { name: "Dr. Budhy Soeksmantono, S.T., M.T.", imagePath: "img/kk/dosen-stig/Pa Budhy.jpg" },
      { name: "Ir. Agung Budi Harto, M.Sc., Ph.D.", imagePath: "img/kk/dosen-stig/Pa Agung.jpg" },
      { name: "Dr. Eng. Anjar Dimara Sakti, S.T., M.Sc.", imagePath: "img/kk/dosen-stig/Pa Anjar.jpg" },
      { name: "Dr. Rio Raharja, S.T., M.T.", imagePath: "img/kk/dosen-stig/Pa Rio.jpg" },
    ],
  },
  {
    slug: "hidro", nameId: "Hidrografi",
    lecturers: [
      { name: "Prof. Dr.rer.nat. Poerbandono, S.T., M.M.", imagePath: "img/kk/dosen-hidro/hidro-1.png" },
      { name: "Prof. Dr. Ir. Eka Djunarsjah, M.T.", imagePath: "img/kk/dosen-hidro/hidro-2.png" },
      { name: "Dr.rer.nat. Wiwin Windupranata, S.T., M.Si.", imagePath: "img/kk/dosen-hidro/hidro-3.png" },
      { name: "Dr. Ir. Dwi Wisayantono, M.T.", imagePath: "img/kk/dosen-hidro/hidro-4.png" },
      { name: "Gabriella Alodia, S.T., M.Sc., Ph.D.", imagePath: "img/kk/dosen-hidro/hidro-5.png" },
      { name: "Dr. Fickrie Muhammad, S.T., M.Sc.", imagePath: "img/kk/dosen-hidro/hidro-6.png" },
      { name: "Iyan Eka Mulia, S.Si., M.T., Ph.D.", imagePath: "img/kk/dosen-hidro/hidro-7.png" },
      { name: "Miga Magenika Julian, S.T., M.T.", imagePath: "img/kk/dosen-hidro/hidro-8.png" },
      { name: "Dr. Madam Taqiyya, S.Si., M.Sc.", imagePath: "img/kk/dosen-hidro/hidro-9.jpg" },
    ],
  },
  {
    slug: "siska", nameId: "Sistem Spasial dan Kadaster",
    lecturers: [
      { name: "Prof. Dr. Irwan Meilano, S.T., M.Sc.", imagePath: "img/kk/dosen-siska/siska-1.png" },
      { name: "Dr. Andri Hernandi, S.T., M.T.", imagePath: "img/kk/dosen-siska/siska-2.png" },
      { name: "Dr. Asep Yusup Saptari, S.T., M.Sc.", imagePath: "img/kk/dosen-siska/siska-3.png" },
      { name: "Dr. Deni Suwardhi, S.T., M.T.", imagePath: "img/kk/dosen-siska/siska-4.png" },
      { name: "Dr. Alfita Puspa Handayani, S.T., M.T.", imagePath: "img/kk/dosen-siska/siska-5.png" },
      { name: "Dr.techn. Nabila Sofia Eryan Putri, S.T., M.T.", imagePath: "img/kk/dosen-siska/siska-6.jpeg" },
      { name: "Dr.rer.pol. Rizqi Abdulharis, S.T., M.Sc.", imagePath: "img/kk/dosen-siska/siska-7.png" },
      { name: "Dr. Ratri Widyastuti, S.T., M.T.", imagePath: "img/kk/dosen-siska/siska-8.png" },
      { name: "Sella Lestari Nurmaulia, S.T., M.T.", imagePath: "img/kk/dosen-siska/siska-9.png" },
    ],
  },
];

export const knownGroups = (): KnownGroup[] => (globalThis.gdGroups?.length ? globalThis.gdGroups : DEFAULT_GROUPS);

const slugify = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** "Prof. Dr. Irwan Meilano, S.T., M.Sc." menjadi "Irwan Meilano" */
export const plainName = (name: string) =>
  name.split(",")[0].replace(/^(?:(?:prof|dr|drs|dra|ir|eng|techn|rer|nat|pol|h|hj)\.\s*)+/i, "").trim();

// Alamat yang mudah dibaca. Kelompok baru dari admin memakai namanya sendiri.
const GROUP_SLUGS: Record<string, string> = {
  srig: "geodesi", stig: "informasi-geografis", hidro: "hidrografi", siska: "sistem-spasial-dan-kadaster",
};

export const GROUP_PREFIX = "research-groups/";
/** Kunci halaman, misalnya "research-groups/hidrografi" */
export const groupKey = (g: { slug: string; nameId: string }) => GROUP_PREFIX + (GROUP_SLUGS[g.slug] ?? slugify(g.nameId));
/** Kunci halaman, misalnya "research-groups/hidrografi/gabriella-alodia" */
export const lecturerKey = (g: { slug: string; nameId: string }, name: string) => `${groupKey(g)}/${slugify(plainName(name))}`;

/** Kelompok, dan dosennya kalau kuncinya halaman dosen. null = tidak ada. */
export function findGroupPage<G extends { slug: string; nameId: string; lecturers: { name: string }[] }>(
  key: string, groups: G[]
): { group: G; lecturer: G["lecturers"][number] | null } | null {
  for (const group of groups) {
    if (groupKey(group) === key) return { group, lecturer: null };
    const lecturer = group.lecturers.find((l) => lecturerKey(group, l.name) === key);
    if (lecturer) return { group, lecturer };
  }
  return null;
}
