/** Nomor telepon atau email yang bisa diklik. "(022)-2530701" menjadi tel:+62222530701. */
export function ContactLink({ value }: { value: string }) {
  const href = value.includes("@") ? `mailto:${value}` : `tel:${value.replace(/[^\d+]/g, "").replace(/^0/, "+62")}`;
  return <a href={href}><span className="gd-line">{value}</span></a>;
}
