import type { Metadata } from 'next';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { searchProducts, categories } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { AdBanner } from '@/components/AdSense';

export const metadata: Metadata = { title: 'Search Results', description: 'Search results across all products on NuventoShop.' };

const popularSearches = ['kurta', 'face wash', 'serum', 'backpack', 'bedsheet', 'lipstick', 'kajal'];

export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q ?? '').trim();
  const results = q ? searchProducts(q) : [];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <p className="eyebrow">Search</p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-1">
        {q ? <>Results for &ldquo;{q}&rdquo;</> : 'Search deals'}
      </h1>
      <p className="text-ink-soft mt-2 mb-6">
        {/* No counts anywhere (owner: never show how many products match). */}
        {q ? 'Deals matching your search' : 'Hand-picked deals to search through'}
      </p>
      <AdBanner className="mb-6" />

      {results.length === 0 ? (
        <div className="text-center py-16 px-4">
          <span className="mx-auto mb-5 flex w-16 h-16 items-center justify-center rounded-full bg-terracotta-light">
            <Search size={28} className="text-terracotta" />
          </span>
          {q ? (
            <>
              <p className="font-display text-2xl font-semibold text-ink">No products match &ldquo;{q}&rdquo;</p>
              <p className="text-ink-soft text-sm mt-2 max-w-sm mx-auto">Check the spelling, try a shorter word, or browse a category instead.</p>
            </>
          ) : (
            <>
              <p className="font-display text-2xl font-semibold text-ink">What are you looking for?</p>
              <p className="text-ink-soft text-sm mt-2 max-w-sm mx-auto">Try one of the popular searches below, or browse by category.</p>
            </>
          )}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {popularSearches.map((term) => (
              <Link key={term} href={`/search?q=${encodeURIComponent(term)}`} className="chip">
                {term}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {categories.slice(0, 6).map((cat) => (
              <Link key={cat.id} href={`/category/${cat.slug}`} className="chip !text-xs">
                {cat.emoji} {cat.name.split('&')[0].trim()}
              </Link>
            ))}
          </div>
          <Link href="/products" className="btn btn-primary mt-8">Browse all products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {results.map((p, i) => (
            <Reveal key={p.id} delay={(i % 8) * 50}><ProductCard product={p} priority={i < 4} /></Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
