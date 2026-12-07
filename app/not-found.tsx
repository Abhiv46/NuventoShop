import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts } from '@/lib/data';

/* Unknown routes and unknown/empty categories land here — a bare message
   wastes the visit, so the page also shows the top deals to browse.
   Out-of-stock products are excluded — same rule as "Today's best deals":
   a suggestion you cannot buy is not a suggestion. */
export default function NotFound() {
  const suggestions = getFeaturedProducts().filter((p) => p.stockStatus !== 'out').slice(0, 5);
  return (
    <>
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-ink mb-2">Page not found</h1>
        <p className="text-ink-soft mb-8">The page you&apos;re looking for doesn&apos;t exist or may have moved.</p>
        <Link href="/" className="bg-ink text-ivory font-medium px-6 py-3 rounded-full hover:bg-terracotta transition-colors inline-block">
          Back to home
        </Link>
      </div>
      {suggestions.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <h2 className="font-display text-2xl font-semibold text-ink mb-6 text-center">You may like these deals</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {suggestions.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </>
  );
}
