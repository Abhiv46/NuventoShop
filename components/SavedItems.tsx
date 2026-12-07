'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';
import { getWishlist, clearWishlist } from '@/lib/wishlist';
import { products } from '@/lib/data';
import { Heart, Trash2 } from 'lucide-react';

/** Saved items — reads the visitor's own wishlist from localStorage. */
export default function SavedItems() {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const refresh = () => {
      setIds(getWishlist());
      setReady(true);
    };
    refresh();
    window.addEventListener('nuvento-wishlist', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('nuvento-wishlist', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  if (!ready) return null;

  const items = ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (items.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <span className="mx-auto mb-5 flex w-16 h-16 items-center justify-center rounded-full bg-terracotta-light">
          <Heart size={28} className="text-terracotta" />
        </span>
        <p className="font-display text-2xl font-semibold text-ink">No saved items yet</p>
        <p className="text-ink-soft text-sm mt-2 max-w-sm mx-auto">
          Tap the heart on any deal to save it here — no account needed, saved on this device only.
        </p>
        <Link href="/products" className="btn btn-primary mt-6">Browse all deals</Link>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-dark/60">
        <p className="text-sm text-ink-soft">
          <span className="font-semibold text-ink">{items.length}</span> {items.length === 1 ? 'deal' : 'deals'} saved on this device
        </p>
        <button
          type="button"
          onClick={() => clearWishlist()}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-terracotta transition-colors duration-200"
        >
          <Trash2 size={14} /> Clear all
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
