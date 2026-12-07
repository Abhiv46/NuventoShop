import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * Shared section header — one treatment everywhere:
 * small terracotta eyebrow, Fraunces title, optional "View all" link.
 */
export default function SectionHeader({
  eyebrow,
  title,
  href,
  linkLabel = 'View all',
  tone = 'text-terracotta',
  dark = false,
}: {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
  tone?: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6">
      <div>
        <span className={`eyebrow ${dark ? 'text-turmeric' : tone}`}>{eyebrow}</span>
        <h2 className={`section-title mt-1 ${dark ? 'text-ivory' : ''}`}>{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className={`link-underline hidden sm:inline-flex items-center gap-1 text-sm font-semibold transition-colors duration-200 shrink-0 ${
            dark ? 'text-ivory/70 hover:text-turmeric' : 'text-ink-soft hover:text-terracotta'
          }`}
        >
          {linkLabel} <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}
