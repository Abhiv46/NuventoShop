import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { Search, ArrowUpDown, X, Gift } from 'lucide-react';
import { products, getVisibleCategories, type Product } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { AdBanner, AdInFeed } from '@/components/AdSense';

export const metadata: Metadata = { title: 'All Products – Best Deals for Women', description: 'Browse all curated products at best prices.' };

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'discount' | 'rating';

const sortOptions: { label: string; value: SortKey }[] = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: low to high', value: 'price-asc' },
  { label: 'Price: high to low', value: 'price-desc' },
  { label: 'Biggest discount', value: 'discount' },
  { label: 'Top rated', value: 'rating' },
];

const priceBands = [
  { label: 'Under ₹499', min: '', max: '499' },
  { label: '₹500 – ₹999', min: '500', max: '999' },
  { label: '₹1,000+', min: '1000', max: '' },
];

const merchants = [
  { label: 'Amazon', value: 'amazon' },
  { label: 'Flipkart', value: 'flipkart' },
  { label: 'Myntra', value: 'myntra' },
  { label: 'Nykaa', value: 'nykaa' },
];

/** Curated edits — real filters over the live catalogue, nothing invented. */
const edits: Record<string, { title: string; subtitle: string; cats: string[]; max: number }> = {
  wedding: {
    title: 'Wedding guest under ₹1,499',
    subtitle: 'Ethnic wear, bags and heels that photograph beautifully — every deal under ₹1,499.',
    cats: ['fashion', 'bags', 'footwear'],
    max: 1499,
  },
  office: {
    title: 'Office wear under ₹999',
    subtitle: 'Clean, comfortable workwear — kurtas, co-ords and a work bag, all under ₹999.',
    cats: ['fashion', 'bags'],
    max: 999,
  },
  skincare: {
    title: 'Beginner skincare under ₹1,500',
    subtitle: 'Start simple: cleanse, treat, protect — everything under ₹1,500.',
    cats: ['beauty'],
    max: 1500,
  },
};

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

export default function ProductsPage({ searchParams }: { searchParams: { filter?: string; category?: string; cats?: string; sort?: string; max?: string; min?: string; rating?: string; merchant?: string; gift?: string; edit?: string } }) {
  const filter = searchParams.filter ?? '';
  const sort = (sortOptions.some((o) => o.value === searchParams.sort) ? searchParams.sort : 'featured') as SortKey;
  const edit = edits[searchParams.edit ?? ''];

  const effCats = searchParams.cats
    ? searchParams.cats.split(',').filter(Boolean)
    : edit
      ? edit.cats
      : searchParams.category
        ? [searchParams.category]
        : [];
  const effMax = searchParams.max ? Number(searchParams.max) : edit?.max;
  const effMin = searchParams.min ? Number(searchParams.min) : undefined;
  const effRating = searchParams.rating ? Number(searchParams.rating) : undefined;
  const effMerchant = searchParams.merchant ?? '';
  const effGift = searchParams.gift === '1';

  let filtered = [...products];
  if (filter) filtered = filtered.filter((p) => p.badge === filter);
  if (effCats.length > 0) filtered = filtered.filter((p) => effCats.includes(p.category));
  if (effMax !== undefined && !Number.isNaN(effMax)) filtered = filtered.filter((p) => p.price <= effMax);
  if (effMin !== undefined && !Number.isNaN(effMin)) filtered = filtered.filter((p) => p.price >= effMin);
  if (effRating) filtered = filtered.filter((p) => p.rating >= effRating);
  if (effMerchant) filtered = filtered.filter((p) => p.affiliateSource === effMerchant);
  /* "Free gift" = products on Nykaa, whose published offer is a free gift on orders above ₹999. */
  if (effGift) filtered = filtered.filter((p) => p.affiliateSource === 'nykaa');
  filtered = sortProducts(filtered, sort);

  const hasFilters = Boolean(filter || effCats.length > 0 || effMax !== undefined || effMin !== undefined || effRating || effMerchant || effGift);

  const tabs = [{ l: 'All', v: '' },{ l: 'Bestsellers', v: 'bestseller' },{ l: 'Trending', v: 'trending' },{ l: 'New', v: 'new' },{ l: 'Deals', v: 'deal' }];

  const buildHref = (overrides: { filter?: string; cats?: string; category?: string; sort?: string; max?: string; min?: string; rating?: string; merchant?: string; gift?: string }) => {
    const params = new URLSearchParams();
    const f = overrides.filter !== undefined ? overrides.filter : filter;
    const c = overrides.cats !== undefined ? overrides.cats : overrides.category !== undefined ? overrides.category : (searchParams.cats ?? searchParams.category ?? '');
    const s = overrides.sort !== undefined ? overrides.sort : sort;
    const mx = overrides.max !== undefined ? overrides.max : (searchParams.max ?? '');
    const mn = overrides.min !== undefined ? overrides.min : (searchParams.min ?? '');
    const r = overrides.rating !== undefined ? overrides.rating : (searchParams.rating ?? '');
    const m = overrides.merchant !== undefined ? overrides.merchant : (searchParams.merchant ?? '');
    const g = overrides.gift !== undefined ? overrides.gift : (searchParams.gift ?? '');
    /* Changing category or price band drops the edit — its heading would no longer describe the list. */
    const keepEdit = !('cats' in overrides || 'category' in overrides || 'max' in overrides || 'min' in overrides) && searchParams.edit;
    if (f) params.set('filter', f);
    if (c) params.set('cats', c);
    if (s && s !== 'featured') params.set('sort', s);
    if (mx) params.set('max', mx);
    if (mn) params.set('min', mn);
    if (r) params.set('rating', r);
    if (m) params.set('merchant', m);
    if (g) params.set('gift', g);
    if (keepEdit) params.set('edit', searchParams.edit as string);
    const q = params.toString();
    return q ? `/products?${q}` : '/products';
  };

  const activeBand = priceBands.find((b) => b.min === (searchParams.min ?? '') && b.max === (searchParams.max ?? ''));

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <p className="eyebrow">{edit ? 'Curated edit' : 'All deals'}</p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-1">{edit ? edit.title : 'All products'}</h1>
      <p className="text-ink-soft mt-2 mb-6">
        {/* No counts anywhere (owner: never show how many products match) —
            just the edit subtitle, or a plain line for the full catalogue. */}
        {edit ? edit.subtitle : 'Hand-picked deals from Amazon, Flipkart, Myntra & Nykaa — checked every week.'}
      </p>
      <AdBanner className="mb-6" />

      <div className="flex flex-wrap items-center gap-2 mb-4">
        {tabs.map(({ l, v }) => (
          <Link key={v} href={buildHref({ filter: v })}
            className={`chip ${filter === v ? 'chip-active' : ''}`}>
            {l}
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Link href={buildHref({ cats: '' })} className={`chip !text-xs ${effCats.length === 0 ? 'chip-active' : ''}`}>All Categories</Link>
        {getVisibleCategories().map((cat) => {
          const active = effCats.length === 1 && effCats[0] === cat.id;
          const next = active ? '' : cat.id;
          return (
            <Link key={cat.id} href={buildHref({ cats: next })} className={`chip !text-xs ${active ? 'chip-active' : ''}`}>
              {cat.emoji} {cat.name.split('&')[0].trim()}
            </Link>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-xs font-bold uppercase tracking-wide text-ink-soft mr-1">Price</span>
        {priceBands.map((b) => {
          const active = activeBand === b;
          return (
            <Link key={b.label} href={buildHref(active ? { min: '', max: '' } : { min: b.min, max: b.max })}
              className={`chip !text-xs ${active ? 'chip-active' : ''}`}>
              {b.label}
            </Link>
          );
        })}
        <span className="text-xs font-bold uppercase tracking-wide text-ink-soft mr-1 ml-3">Rating</span>
        <Link href={buildHref(effRating ? { rating: '' } : { rating: '4' })}
          className={`chip !text-xs ${effRating ? 'chip-active' : ''}`}>
          4★ &amp; up
        </Link>
        <span className="text-xs font-bold uppercase tracking-wide text-ink-soft mr-1 ml-3">Store</span>
        {merchants.map(({ label, value }) => (
          <Link key={value} href={buildHref(effMerchant === value ? { merchant: '' } : { merchant: value })}
            className={`chip !text-xs ${effMerchant === value ? 'chip-active' : ''}`}>
            {label}
          </Link>
        ))}
        <Link href={buildHref(effGift ? { gift: '' } : { gift: '1' })}
          className={`chip !text-xs ${effGift ? 'chip-active' : ''}`}>
          <Gift size={12} /> Free gift
        </Link>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-dark/60">
        {/* No "Showing N of M deals" count (owner: no counts anywhere). The
            Clear-filters link only appears when a filter is active. */}
        {hasFilters ? (
          <p className="text-sm text-ink-soft">
            <Link href="/products" className="inline-flex items-center gap-1 font-medium text-terracotta hover:underline underline-offset-2">
              <X size={13} /> Clear all filters
            </Link>
          </p>
        ) : (
          <p className="text-sm text-ink-soft">All deals, checked every week.</p>
        )}
        <div className="flex items-center gap-2">
          <ArrowUpDown size={15} className="text-ink-soft" />
          <label htmlFor="sort" className="text-sm font-medium text-ink-soft">Sort by</label>
          <div className="flex flex-wrap gap-1.5">
            {sortOptions.map(({ label, value }) => (
              <Link key={value} href={buildHref({ sort: value })}
                className={`chip !py-1.5 !px-3 !text-xs ${sort === value ? 'chip-active' : ''}`}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 px-4">
          <span className="mx-auto mb-5 flex w-16 h-16 items-center justify-center rounded-full bg-terracotta-light">
            <Search size={28} className="text-terracotta" />
          </span>
          <p className="font-display text-2xl font-semibold text-ink">No products match these filters</p>
          <p className="text-ink-soft text-sm mt-2 max-w-sm mx-auto">Try a different price band, rating or store — or clear the filters to see every deal we have.</p>
          <Link href="/products" className="btn btn-primary mt-6">View all products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {filtered.map((p, i) => (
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
      )}
    </div>
  );
}
