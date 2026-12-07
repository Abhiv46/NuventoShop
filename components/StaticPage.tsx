import type { ReactNode } from 'react';

/**
 * Shared shell for static pages (About, Contact, Privacy, Terms,
 * Affiliate Disclosure): one eyebrow, one Fraunces title, one
 * centred column, one prose treatment. No template look.
 */
export default function StaticPage({
  eyebrow,
  title,
  intro,
  children,
  wide = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={`mx-auto px-4 sm:px-6 py-14 sm:py-16 ${wide ? 'max-w-4xl' : 'max-w-3xl'}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink mt-2 leading-tight">
        {title}
      </h1>
      {intro && <p className="text-ink-soft text-lg leading-relaxed mt-4 max-w-2xl">{intro}</p>}
      <div className="static-prose mt-8 space-y-4 text-[15px]">{children}</div>
    </div>
  );
}
