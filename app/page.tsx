import type { Metadata } from 'next';
import Link from 'next/link';
import ProductImage from '@/components/ProductImage';
import Reveal from '@/components/Reveal';
import SectionHeader from '@/components/SectionHeader';
import { ArrowRight, ShieldCheck, Search as SearchIcon, Clock3, Sparkles, Star, ChevronRight, Flame } from 'lucide-react';
import { products, categories, getFeaturedProducts, getProductsByCategory, getCategoryProductCount, getCategoryMaxDiscount, getMaxDiscount, getUnderPriceProducts, sourceLabels } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import TagBadge from '@/components/TagBadge';
import TrustBar from '@/components/TrustBar';
import RecentlyViewed from '@/components/RecentlyViewed';
import { AdBanner, AdInFeed } from '@/components/AdSense';

export const metadata: Metadata = {
  title: 'NuventoShop – Best Deals for Women in India | Beauty, Fashion & More',
  description: 'Shop curated deals on beauty, skincare, fashion, jewellery & home decor. Best prices from Amazon, Myntra, Nykaa & Flipkart.',
};

const trustStrip = ['Amazon', 'Flipkart', 'Myntra', 'Nykaa'];

/* Dense marketplace grid: 2 cols on mobile, 3 on tablet, 4 on laptop, 5 on desktop */
const denseGrid = 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4';

export default function HomePage() {
  const featured = getFeaturedProducts();
  const beauty   = getProductsByCategory('beauty').slice(0, 5);
  const fashion  = getProductsByCategory('fashion').slice(0, 5);
  const home     = getProductsByCategory('home').slice(0, 5);
  const jewelry  = getProductsByCategory('jewelry').slice(0, 5);
  const topDeals = products.filter((p) => p.badge === 'deal').slice(0, 10);
  const newArrivals = products.filter((p) => p.badge === 'new').slice(0, 5);
  const under499 = getUnderPriceProducts(499).slice(0, 10);
  const under999 = products.filter((p) => p.price >= 499 && p.price < 999).slice(0, 10);
  /* Curated edits — real filters over the live catalogue, nothing invented. */
  const curatedEdits = [
    { key: 'wedding', title: 'Wedding guest under ₹1,499', subtitle: 'Ethnic wear, bags & heels that photograph beautifully.', cats: ['fashion', 'bags', 'footwear'], max: 1499 },
    { key: 'office', title: 'Office wear under ₹999', subtitle: 'Clean, comfortable workwear — kurtas, co-ords & a work bag.', cats: ['fashion', 'bags'], max: 999 },
    { key: 'skincare', title: 'Beginner skincare under ₹1,500', subtitle: 'Cleanse, treat, protect — start simple, under ₹1,500.', cats: ['beauty'], max: 1500 },
  ].map((e) => {
    const items = products.filter((p) => e.cats.includes(p.category) && p.price <= e.max);
    return { ...e, count: items.length, image: items[0]?.image ?? '' };
  });
  const moreDeals = products.filter((p) => !featured.some((f) => f.id === p.id)).slice(0, 10);
  const maxDiscount = getMaxDiscount();
  const storeCount = new Set(products.map((p) => p.affiliateSource)).size;
  /* Top brands by real max discount in the live catalogue — honest "Up to X% off" */
  const brandRow = Array.from(
    products.reduce((m, p) => m.set(p.brand, Math.max(m.get(p.brand) ?? 0, p.discount)), new Map<string, number>())
  ).map(([brand, discount]) => ({ brand, discount }))
    .filter((b) => b.discount > 0)
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 8);

  const heroDeal = featured[0];
  const heroMinis = featured.slice(1, 4);
  const heroSrc = heroDeal ? (sourceLabels[heroDeal.affiliateSource] ?? { label: 'Buy Now', color: '#B3164C' }) : null;

  return (
    <>
      <div className="rose-gradient text-ivory py-2.5 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm font-bold tracking-wide text-center flex-wrap">
          <Flame size={16} className="text-turmeric flex-shrink-0" />
          Hand-picked deals, price-checked this week
          <Flame size={16} className="text-turmeric flex-shrink-0" />
        </div>
      </div>

      {/* ============ HERO — clean marketplace hero ============ */}
      <section className="relative overflow-hidden bg-ivory pt-10 pb-12 sm:pt-14 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-terracotta-light/50 blur-3xl" />
          <div className="absolute top-1/3 -left-32 w-[340px] h-[340px] rounded-full bg-jewel-light/60 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy — left */}
          <div className="lg:col-span-5 space-y-5 animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-dark px-3.5 py-1.5 text-xs font-bold tracking-wide text-terracotta uppercase shadow-sm">
              <Sparkles size={13} /> Hand-picked this week
            </span>
            <h1 className="font-display text-[2.35rem] leading-[1.05] sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-ink">
              The good stuff,{' '}
              <span className="relative inline-block whitespace-nowrap">
                <span className="gradient-text italic">already found</span>
                <svg aria-hidden viewBox="0 0 300 20" className="absolute -bottom-1.5 left-0 w-full h-3 text-turmeric" preserveAspectRatio="none">
                  <path d="M2 14 Q 80 2, 150 10 T 298 8" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
                </svg>
              </span>{' '}
              for you.
            </h1>
            <p className="text-ink-soft text-base sm:text-lg leading-relaxed max-w-md">
              We dig through Amazon, Myntra, Nykaa and Flipkart so you don&apos;t have to — and link straight to the best price.
            </p>
            <p className="text-sm font-semibold text-terracotta">सही दाम, सही सामान — हर हफ़्ते जाँचा हुआ।</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/products" className="btn btn-primary">
                Shop all deals <ArrowRight size={18} />
              </Link>
              <Link href="/category/beauty-skincare" className="btn btn-secondary">
                Beauty picks
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft pt-1">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck size={16} className="text-jewel" /> Verified links</span>
              <span className="inline-flex items-center gap-1.5"><SearchIcon size={16} className="text-jewel" /> Price-checked</span>
              <span className="inline-flex items-center gap-1.5"><Clock3 size={16} className="text-jewel" /> Updated weekly</span>
            </div>

            <dl className="grid grid-cols-3 gap-4 pt-6 mt-2 border-t border-stone-dark max-w-md">
              <div>
                <dt className="sr-only">Hand-picked deals</dt>
                <dd className="font-display text-2xl sm:text-3xl font-bold text-jewel-dark">{products.length}</dd>
                <dd className="text-xs text-ink-soft mt-0.5">Hand-picked deals</dd>
              </div>
              <div>
                <dt className="sr-only">Trusted stores</dt>
                <dd className="font-display text-2xl sm:text-3xl font-bold text-jewel-dark">{storeCount}</dd>
                <dd className="text-xs text-ink-soft mt-0.5">Trusted stores</dd>
              </div>
              <div>
                <dt className="sr-only">Maximum discount</dt>
                <dd className="font-display text-2xl sm:text-3xl font-bold text-jewel-dark">Up to {maxDiscount}%</dd>
                <dd className="text-xs text-ink-soft mt-0.5">Off, checked prices</dd>
              </div>
            </dl>
          </div>

          {/* Deal of the day — right: one hero deal + three quick deals */}
          {heroDeal && heroSrc && (
            <div className="lg:col-span-7 animate-fade-up" style={{ animationDelay: '.12s' }}>
              <div className="rounded-3xl bg-white border border-stone-dark shadow-[0_24px_60px_-20px_rgba(43,20,32,0.25)] overflow-hidden">
                <div className="grid sm:grid-cols-2">
                  <Link href={`/products/${heroDeal.id}`} className="relative block bg-white border-b sm:border-b-0 sm:border-r border-stone-dark/60">
                    <div className="relative aspect-square">
                      <ProductImage src={heroDeal.image} alt={heroDeal.name} fill sizes="(max-width:1024px) 90vw, 40vw" className="object-contain p-6" priority />
                      <TagBadge label={`-${heroDeal.discount}%`} />
                    </div>
                  </Link>
                  <div className="p-6 sm:p-7 flex flex-col justify-center gap-3">
                    <span className="inline-flex w-fit items-center rounded-full bg-ink px-3 py-1 text-[11px] font-bold tracking-wide text-ivory uppercase">
                      Deal of the day
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">{heroDeal.brand}</p>
                      <Link href={`/products/${heroDeal.id}`} className="hover:text-terracotta transition-colors duration-200">
                        <h2 className="font-display text-2xl font-semibold leading-snug text-ink mt-1">{heroDeal.name}</h2>
                      </Link>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-0.5 bg-[#067d3b] text-white text-[11px] font-bold px-1.5 py-0.5 rounded">
                        {heroDeal.rating.toFixed(1)} <Star size={9} className="fill-white text-white" />
                      </span>
                      <span className="text-xs text-ink-soft">({heroDeal.reviews.toLocaleString('en-IN')} reviews)</span>
                    </div>
                    <div className="flex items-baseline gap-2 flex-wrap font-mono-price">
                      <span className="text-3xl font-semibold text-ink">₹{heroDeal.price.toLocaleString('en-IN')}</span>
                      <span className="text-ink-soft/60 line-through">₹{heroDeal.originalPrice.toLocaleString('en-IN')}</span>
                      <span className="text-sm font-bold text-[#067d3b]">{heroDeal.discount}% off</span>
                    </div>
                    <p className="text-sm font-medium text-jewel">You save ₹{(heroDeal.originalPrice - heroDeal.price).toLocaleString('en-IN')}</p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <a href={heroDeal.affiliateUrl} target="_blank" rel="noopener noreferrer sponsored"
                        className="btn-press inline-flex items-center justify-center gap-1.5 rounded-xl px-6 py-3 text-sm font-semibold text-ivory hover:opacity-90 transition-opacity duration-200"
                        style={{ backgroundColor: heroSrc.color }}>
                        View on {heroSrc.label} <ArrowRight size={15} />
                      </a>
                      <Link href={`/products/${heroDeal.id}`} className="btn btn-ghost !py-3 !px-5 text-sm">
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="divide-y divide-stone-dark/60 border-t border-stone-dark/60">
                  {heroMinis.map((p) => {
                    const s = sourceLabels[p.affiliateSource] ?? { label: 'Buy Now', color: '#B3164C' };
                    return (
                      <Link key={p.id} href={`/products/${p.id}`}
                        className="group flex items-center gap-4 px-5 py-3.5 transition-colors duration-200 hover:bg-ivory">
                        <span className="relative block w-[72px] h-[72px] shrink-0 rounded-xl bg-white border border-stone-dark/60 overflow-hidden">
                          <ProductImage src={p.image} alt={p.name} fill sizes="72px" className="object-contain p-1.5" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-[11px] font-semibold uppercase tracking-wide text-terracotta">{p.brand}</span>
                          <span className="block text-sm font-medium text-ink leading-snug line-clamp-1 group-hover:text-terracotta transition-colors duration-200">{p.name}</span>
                          <span className="mt-0.5 flex items-baseline gap-1.5 font-mono-price">
                            <span className="text-sm font-semibold text-ink">₹{p.price.toLocaleString('en-IN')}</span>
                            <span className="text-xs text-ink-soft/60 line-through">₹{p.originalPrice.toLocaleString('en-IN')}</span>
                            <span className="text-xs font-bold text-[#067d3b]">{p.discount}% off</span>
                          </span>
                        </span>
                        <span className="hidden sm:block text-[11px] font-semibold text-ink-soft">{s.label}</span>
                        <ChevronRight size={17} className="text-ink-soft/60 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-terracotta" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Category circles — quick access */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-6">
        <p className="eyebrow mb-4">Browse categories</p>
        <div className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/category/${cat.slug}`} className="group flex flex-col items-center gap-2 shrink-0 w-[84px] sm:w-[96px]">
              <span className="relative w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full overflow-hidden bg-white border-2 border-white shadow-md ring-1 ring-stone-dark/40 transition-all duration-300 group-hover:ring-terracotta group-hover:shadow-lg group-hover:-translate-y-0.5">
                <ProductImage src={cat.image} alt={cat.name} fill sizes="80px" className="object-cover transition-transform duration-300 group-hover:scale-110" />
              </span>
              <span className="text-xs font-semibold text-ink text-center leading-tight group-hover:text-terracotta transition-colors duration-200">{cat.name.split('&')[0].trim()}</span>
              <span className="text-[11px] text-ink-soft -mt-1">{getCategoryProductCount(cat.id)} items</span>
            </Link>
          ))}
        </div>
      </section>

      <TrustBar />

      <div className="marquee-row bg-ink py-4 overflow-hidden border-b border-ivory/10">
        <div className="marquee-track flex items-center gap-14 whitespace-nowrap w-max">
          {[...trustStrip, ...trustStrip, ...trustStrip].map((s, i) => (
            <span key={i} className="text-ivory/75 text-base font-semibold tracking-wide flex items-center gap-14">
              {s}<span className="text-turmeric">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-2"><AdBanner /></div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Browse" title="Shop by category" href="/products" /></Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {categories.map((cat, i) => {
            const catDiscount = getCategoryMaxDiscount(cat.id);
            return (
            <Reveal key={cat.id} delay={i * 60}>
              <Link href={`/category/${cat.slug}`} className="card-lift group relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(43,20,32,0.10)] hover:shadow-[0_16px_36px_rgba(43,20,32,0.18)] aspect-[4/3] block bg-white">
                <ProductImage src={cat.image} alt={cat.name} fill sizes="(max-width:640px) 50vw,(max-width:1024px) 33vw,25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <span className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center text-lg shadow-sm">{cat.emoji}</span>
                {catDiscount > 0 && (
                  <span className="absolute top-3 right-3 bg-terracotta text-ivory text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                    {catDiscount}% OFF
                  </span>
                )}
                <div className="absolute bottom-4 left-4 text-ivory">
                  <p className="font-bold text-base">{cat.name.split('&')[0].trim()}</p>
                  <p className="text-xs opacity-80 mt-0.5">{getCategoryProductCount(cat.id) > 0 ? `${getCategoryProductCount(cat.id)} items` : 'Coming soon'}</p>
                </div>
              </Link>
            </Reveal>
          );})}
        </div>
      </section>

      {/* Shop by brand — Nykaa-style brand row, "Up to X% off" from real live data */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Top brands" title="Shop by brand" href="/products" /></Reveal>
        <div className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {brandRow.map(({ brand, discount }) => (
            <Link key={brand} href={`/search?q=${encodeURIComponent(brand)}`} className="card-lift group shrink-0 snap-start w-[160px] sm:w-[180px] rounded-2xl border border-stone-dark bg-white px-5 py-5 shadow-[0_8px_24px_rgba(43,20,32,0.08)]">
              <p className="font-display text-lg font-bold text-ink leading-tight line-clamp-2">{brand}</p>
              <p className="text-xs font-bold text-terracotta mt-2">Up to {discount}% off</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-jewel-light/50 py-10 sm:py-12 border-y border-stone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Trending now" title="Bestsellers & top picks" href="/products?filter=bestseller" linkLabel="See all" tone="text-jewel" /></Reveal>
          <div className={denseGrid}>
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} priority={i<5} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4"><AdInFeed /></div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Budget picks" title="Everything under ₹499" href="/products?max=499" linkLabel="See all" tone="text-jewel" /></Reveal>
        <div className={denseGrid}>
          {under499.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
        </div>
      </section>

      <section className="bg-jewel-light/50 py-10 sm:py-12 border-y border-stone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Budget picks" title="Great finds under ₹999" href="/products?min=500&max=999" linkLabel="See all" tone="text-jewel" /></Reveal>
          <div className={denseGrid}>
            {under999.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-terracotta-light/40 py-10 sm:py-12 border-y border-stone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Limited time" title="Today's best deals" href="/products?filter=deal" linkLabel="All deals" /></Reveal>
          <div className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            {topDeals.map((p) => (
              <div key={p.id} className="w-[200px] sm:w-[230px] shrink-0 snap-start">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curated edits — real deals, grouped by occasion & budget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Curated edits" title="Shop by occasion" href="/products" /></Reveal>
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
          {curatedEdits.map((e, i) => (
            <Reveal key={e.key} delay={i * 80}>
              <Link href={`/products?edit=${e.key}`} className="card-lift group relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(43,20,32,0.10)] hover:shadow-[0_16px_36px_rgba(43,20,32,0.18)] aspect-[4/3] block bg-white">
                {e.image && (
                  <ProductImage src={e.image} alt={e.title} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-ivory">
                  <p className="font-display text-xl font-bold leading-tight">{e.title}</p>
                  <p className="text-xs opacity-80 mt-1">{e.subtitle}</p>
                  <p className="text-xs font-bold text-turmeric mt-2 inline-flex items-center gap-1">
                    {e.count} deals <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Beauty" title="Skincare & makeup" href="/category/beauty-skincare" /></Reveal>
        <div className={denseGrid}>
          {beauty.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
        </div>
      </section>

      <section className="bg-jewel-light/50 py-10 sm:py-12 border-y border-stone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Fashion" title="Ethnic wear & more" href="/category/fashion-clothing" tone="text-jewel" /></Reveal>
          <div className={denseGrid}>
            {fashion.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Home & Kitchen" title="Home essentials that last" href="/category/home-decor" /></Reveal>
        <div className={denseGrid}>
          {home.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
        </div>
      </section>

      <section className="bg-terracotta-light/40 py-10 sm:py-12 border-y border-stone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Jewellery" title="Sparkle for every day" href="/category/jewellery-accessories" /></Reveal>
          <div className={denseGrid}>
            {jewelry.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Just landed" title="New arrivals" href="/products" linkLabel="See all" tone="text-jewel" /></Reveal>
        <div className={denseGrid}>
          {newArrivals.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
        </div>
      </section>

      <section className="bg-ink text-ivory py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Keep exploring" title="More deals you'll love" href="/products" linkLabel={`Shop all ${products.length} deals`} dark /></Reveal>
          <div className={denseGrid}>
            {moreDeals.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <RecentlyViewed />

      <section className="bg-ink text-ivory py-16 px-4">
        <Reveal className="max-w-5xl mx-auto text-center">
          <Sparkles size={22} className="mx-auto mb-4 text-turmeric" />
          <h2 className="font-display text-3xl font-semibold mb-3">How we pick</h2>
          <p className="text-ivory/65 mb-10 max-w-md mx-auto">No algorithms, no sponsored placements — just products we&apos;d actually recommend to a friend.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {[{t:'Hand-checked',d:'Every listing reviewed before it goes live'},
              {t:'Price-compared',d:'We check across platforms for the best deal'},
              {t:'Verified links',d:'Direct affiliate links, never redirected spam'},
              {t:'Ships from sellers',d:'Amazon, Myntra & more — never us'}].map(({t,d}, i) => (
              <Reveal key={t} delay={i * 90}>
                <div className="border border-ivory/15 rounded-2xl p-5 text-left transition-colors duration-200 hover:border-turmeric/50 hover:bg-ivory/[0.03] h-full">
                  <h3 className="font-medium text-sm mb-1.5">{t}</h3>
                  <p className="text-ivory/55 text-xs leading-relaxed">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8"><AdBanner /></div>
    </>
  );
}
