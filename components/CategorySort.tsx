'use client';
import { useState } from 'react';
import React from 'react';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { AdInFeed } from '@/components/AdSense';
import { ArrowUpDown } from 'lucide-react';
import type { Product } from '@/lib/data';

/* Client-side sort for the category page. Sort used to live in the URL
   (?sort=...), which forced the whole page to render dynamically — and a
   dynamic page served its not-found shell with a 200 status. With sort in
   client state the page is fully static, so unknown slugs and empty
   categories return a real 404. */
type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'discount' | 'rating';

const sortOptions: { label: string; value: SortKey }[] = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: low to high', value: 'price-asc' },
  { label: 'Price: high to low', value: 'price-desc' },
  { label: 'Biggest discount', value: 'discount' },
  { label: 'Top rated', value: 'rating' },
];

function sortProducts(list: Product[], sort: SortKey): Product[] {
  const arr = [...list];
  switch (sort) {
    case 'price-asc': return arr.sort((a, b) => a.price - b.price);
    case 'price-desc': return arr.sort((a, b) => b.price - a.price);
    case 'discount': return arr.sort((a, b) => b.discount - a.discount);
    case 'rating': return arr.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    default: return arr;
  }
}

export default function CategorySort({ items, categoryName }: { items: Product[]; categoryName: string }) {
  const [sort, setSort] = useState<SortKey>('featured');
  const sorted = sortProducts(items, sort);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-dark/60">
        <p className="text-sm text-ink-soft">
          Showing <span className="font-semibold text-ink">{sorted.length}</span> {sorted.length === 1 ? 'deal' : 'deals'} in {categoryName}
        </p>
        <div className="flex items-center gap-2">
          <ArrowUpDown size={15} className="text-ink-soft" />
          <label className="text-sm font-medium text-ink-soft">Sort by</label>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Sort products">
            {sortOptions.map(({ label, value }) => (
              <button key={value} type="button" onClick={() => setSort(value)} aria-pressed={sort === value}
                className={`chip !py-1.5 !px-3 !text-xs ${sort === value ? 'chip-active' : ''}`}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {sorted.map((p, i) => (
          <React.Fragment key={p.id}>
            <Reveal delay={(i % 8) * 50}><ProductCard product={p} priority={i < 8} /></Reveal>
            {i === 7 && (
              <div className="col-span-2 sm:col-span-3 lg:col-span-4 xl:col-span-5">
                <AdInFeed />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </>
  );
}
