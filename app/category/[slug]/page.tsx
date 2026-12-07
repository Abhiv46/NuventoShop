import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProductImage from '@/components/ProductImage';
import Reveal from '@/components/Reveal';
import { getCategoryBySlug, getProductsByCategory, getCategoryProductCount, getCategoryMaxDiscount, categories, type Product } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import { AdBanner, AdInFeed } from '@/components/AdSense';
import { ChevronRight, Search, ArrowUpDown } from 'lucide-react';

interface Props { params: { slug: string }; searchParams: { sort?: string } }

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) return { title: 'Category Not Found' };
  return {
    title: `${cat.name} – Best Deals | NuventoShop`,
    description: `${cat.description} Shop ${getCategoryProductCount(cat.id)} curated products at best prices.`,
  };
}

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

export default function CategoryPage({ params, searchParams }: Props) {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) notFound();

  const sort = (sortOptions.some((o) => o.value === searchParams.sort) ? searchParams.sort : 'featured') as SortKey;
  const items = sortProducts(getProductsByCategory(cat.id), sort);
  const maxDiscount = getCategoryMaxDiscount(cat.id);

  const sortHref = (value: string) =>
    value === 'featured' ? `/category/${cat.slug}` : `/category/${cat.slug}?sort=${value}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-ink-soft mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-terracotta transition-colors duration-200">Home</Link>
        <ChevronRight size={14} />
        <Link href="/products" className="hover:text-terracotta transition-colors duration-200">Products</Link>
        <ChevronRight size={14} />
        <span className="text-ink font-medium">{cat.name}</span>
      </nav>

      {/* Split banner — text on the left, real photo on the right. No text over the image. */}
      <div className="rounded-3xl bg-white border border-stone-dark shadow-[0_16px_40px_-16px_rgba(43,20,32,0.18)] overflow-hidden mb-8 grid sm:grid-cols-2">
        <div className="p-7 sm:p-10 flex flex-col justify-center gap-3">
          <span className="flex w-12 h-12 items-center justify-center rounded-2xl bg-jewel-light text-2xl shadow-sm">{cat.emoji}</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">{cat.name}</h1>
          <p className="text-ink-soft leading-relaxed">{cat.description}</p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="rounded-full bg-ivory border border-stone-dark px-3 py-1 text-xs font-semibold text-ink">
              {items.length} {items.length === 1 ? 'product' : 'products'}
            </span>
            {maxDiscount > 0 && (
              <span className="rounded-full bg-terracotta px-3 py-1 text-xs font-bold text-ivory">
                Up to {maxDiscount}% off
              </span>
            )}
          </div>
        </div>
        <div className="relative min-h-[220px] sm:min-h-full bg-white border-t sm:border-t-0 sm:border-l border-stone-dark/60">
          <ProductImage src={cat.image} alt={cat.name} fill sizes="(max-width:640px) 100vw, 50vw" className="object-contain p-6" priority />
        </div>
      </div>

      <AdBanner className="mb-8" />

      {items.length === 0 ? (
        <div className="text-center py-20 px-4">
          <span className="mx-auto mb-5 flex w-16 h-16 items-center justify-center rounded-full bg-terracotta-light">
            <Search size={28} className="text-terracotta" />
          </span>
          <p className="font-display text-2xl font-semibold text-ink">No products in this category yet</p>
          <p className="text-ink-soft text-sm mt-2 max-w-sm mx-auto">We&apos;re still curating deals for {cat.name}. Browse the other categories meanwhile.</p>
          <Link href="/products" className="btn btn-primary mt-6">Browse all products</Link>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-dark/60">
            <p className="text-sm text-ink-soft">
              Showing <span className="font-semibold text-ink">{items.length}</span> {items.length === 1 ? 'deal' : 'deals'} in {cat.name}
            </p>
            <div className="flex items-center gap-2">
              <ArrowUpDown size={15} className="text-ink-soft" />
              <label className="text-sm font-medium text-ink-soft">Sort by</label>
              <div className="flex flex-wrap gap-1.5">
                {sortOptions.map(({ label, value }) => (
                  <Link key={value} href={sortHref(value)}
                    className={`chip !py-1.5 !px-3 !text-xs ${sort === value ? 'chip-active' : ''}`}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {items.map((p, i) => (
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
      )}
    </div>
  );
}
