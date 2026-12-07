'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Brand strip — horizontal scroll with a right/left edge fade and arrow
 * buttons, so the row never looks cut off. Arrows and fades hide themselves
 * when the row fits or when there is nothing more to scroll to.
 */
export default function BrandRow({ brands }: { brands: { brand: string; discount: number }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const update = () => {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const scrollBy = (dir: number) => ref.current?.scrollBy({ left: dir * 400, behavior: 'smooth' });

  return (
    <div className="relative">
      <div
        ref={ref}
        onScroll={update}
        className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x pb-2 scroll-smooth"
      >
        {brands.map(({ brand, discount }) => (
          <Link
            key={brand}
            href={`/search?q=${encodeURIComponent(brand)}`}
            className="card-lift group shrink-0 snap-start w-[160px] sm:w-[180px] rounded-2xl border border-stone-dark bg-white px-5 py-5 shadow-[0_8px_24px_rgba(43,20,32,0.08)]"
          >
            <p className="font-display text-lg font-bold text-ink leading-tight line-clamp-2">{brand}</p>
            {/* "Up to X% off" only when a buyable product of this brand actually
                carries that discount (computed in app/page.tsx, out-of-stock
                excluded). Otherwise a neutral line — never a discount claim
                for a brand whose products cannot be bought. */}
            {discount > 0 ? (
              <p className="text-xs font-bold text-terracotta mt-2">Up to {discount}% off</p>
            ) : (
              <p className="text-xs font-medium text-ink-soft mt-2">Shop the collection</p>
            )}
          </Link>
        ))}
      </div>
      {/* Edge fades — signal more content without a hard cut */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#FFF6F2] to-transparent transition-opacity duration-200 ${canLeft ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#FFF6F2] to-transparent transition-opacity duration-200 ${canRight ? 'opacity-100' : 'opacity-0'}`}
      />
      {canLeft && (
        <button
          onClick={() => scrollBy(-1)}
          aria-label="Scroll brands left"
          className="absolute left-1 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-stone-dark shadow-md flex items-center justify-center text-ink hover:bg-terracotta hover:text-ivory hover:border-terracotta transition-colors duration-200"
        >
          <ChevronLeft size={18} />
        </button>
      )}
      {canRight && (
        <button
          onClick={() => scrollBy(1)}
          aria-label="Scroll brands right"
          className="absolute right-1 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white border border-stone-dark shadow-md flex items-center justify-center text-ink hover:bg-terracotta hover:text-ivory hover:border-terracotta transition-colors duration-200"
        >
          <ChevronRight size={18} />
        </button>
      )}
    </div>
  );
}
