import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProductImage from '@/components/ProductImage';
import { getCategoryBySlug, getProductsByCategory, getCategoryProductCount, getCategoryMaxDiscount, getVisibleCategories } from '@/lib/data';
import CategorySort from '@/components/CategorySort';
import { AdBanner } from '@/components/AdSense';
import { ChevronRight } from 'lucide-react';

interface Props { params: { slug: string } }

export function generateStaticParams() {
  /* Empty categories (e.g. jewellery until its products land) get no page. */
  return getVisibleCategories().map((c) => ({ slug: c.slug }));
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

/* The page is fully static: sort lives in client state (CategorySort), so no
   searchParams are read here. Unknown slugs 404 at routing (dynamicParams
   is false) and empty categories 404 via notFound() below — both real 404s. */
export default function CategoryPage({ params }: Props) {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) notFound();

  const items = getProductsByCategory(cat.id);
  /* A category with no products has no page — never render an empty grid. */
  if (items.length === 0) notFound();
  const maxDiscount = getCategoryMaxDiscount(cat.id);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

      <CategorySort items={items} categoryName={cat.name} />
    </div>
  );
}
