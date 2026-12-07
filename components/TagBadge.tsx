/**
 * Clean discount/badge pill — top-left of a product image.
 * One style everywhere: small, bold, terracotta (or ink for
 * bestseller), never rotated, never overlapping text.
 */
export default function TagBadge({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <span
      className={`absolute top-2.5 left-2.5 z-10 rounded-full px-2.5 py-1 text-[11px] font-bold leading-none tracking-wide shadow-sm ${
        dark ? 'bg-ink text-ivory' : 'bg-terracotta text-ivory'
      }`}
    >
      {label}
    </span>
  );
}
