'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import ProductImage from './ProductImage';
import { getRecentlyViewed, clearRecentlyViewed } from '@/lib/wishlist';
import { products } from '@/lib/data';
import { Trash2 } from 'lucide-react';

/**
 * "Recently viewed" strip — the visitor's own browsing history,
 * stored on their device only. Hidden when empty.
 */
export default function RecentlyViewed() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    const refresh = () => setIds(getRecentlyViewed());
    refresh();
    window.addEventListener('nuvento-recent', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('nuvento-recent', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  if (ids.length === 0) return null;

  const items = ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (items.length === 0) return null;

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <span className="eyebrow">Your browsing</span>
          <h2 className="section-title mt-1">Recently viewed</h2>
        </div>
        <button
          type="button"
          onClick={() => clearRecentlyViewed()}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-terracotta transition-colors duration-200"
        >
          <Trash2 size={14} /> Clear history
        </button>
      </div>
      <div className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
        {items.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="card-lift group shrink-0 snap-start w-[220px] rounded-2xl border border-stone-dark bg-white p-4 flex items-center gap-3"
          >
            <span className="relative block w-16 h-16 shrink-0 rounded-xl bg-white border border-stone-dark/60 overflow-hidden">
              <ProductImage src={p.image} alt={p.name} fill sizes="64px" className="object-contain p-1" />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-terracotta">{p.brand}</span>
              <span className="block text-sm font-medium text-ink leading-snug line-clamp-2 group-hover:text-terracotta transition-colors duration-200">{p.name}</span>
              <span className="mt-0.5 block font-mono-price text-sm font-semibold text-ink">₹{p.price.toLocaleString('en-IN')}</span>
            </span>
          </Link>
        ))}
      </div>
      <p className="text-xs text-ink-soft/70 mt-3">Saved on this device only — nothing leaves your browser.</p>
    </section>
  );
}
