import type { Metadata } from 'next';
import Link from 'next/link';
import ProductImage from '@/components/ProductImage';
import Reveal from '@/components/Reveal';
import SectionHeader from '@/components/SectionHeader';
import { ArrowRight, ShieldCheck, Search as SearchIcon, Clock3, Sparkles, Star, Flame } from 'lucide-react';
import { products, getVisibleCategories, getFeaturedProducts, getProductsByCategory, getCategoryMaxDiscount, getMaxDiscount, getUnderPriceProducts, sourceLabels, type Product } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import BrandRow from '@/components/BrandRow';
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
  /* Homepage rails — full rows only, no repetition:
     - the hero product counts as an appearance, so it never shows in a rail;
     - each product appears in at most 2 rails (hero + rails counted together);
     - every rail is trimmed to a full row of 5 (or 10); a rail with fewer
       than 5 distinct products renders nothing;
     - "Today's best deals" is the top discounts overall (only 3 products
       carry the 'deal' badge, so the badge alone can't fill a row);
     - home (3 products) and wellness (3) share one rail — neither can fill
       a row alone; "New arrivals" is gone for the same reason (only 2
       'new' products exist) — those products still show in other rails. */
  const isDeal = (p: Product) => p.discount > 0;
  const featured = getFeaturedProducts();
  const heroDeal = featured.find((p) => p.category === 'beauty' && p.discount > 0) ?? featured[0];
  const shown = new Map<string, number>();
  if (heroDeal) shown.set(heroDeal.id, 2);
  const takeFull = (list: Product[], n: number) => {
    const picked: Product[] = [];
    for (const p of list) {
      if (picked.length >= n) break;
      if ((shown.get(p.id) ?? 0) >= 2) continue;
      picked.push(p);
      shown.set(p.id, (shown.get(p.id) ?? 0) + 1);
    }
    const full = Math.floor(picked.length / 5) * 5;
    for (const p of picked.slice(full)) shown.set(p.id, (shown.get(p.id) ?? 1) - 1);
    return picked.slice(0, full);
  };

  const trending = takeFull(featured.filter(isDeal), 10);
  const under499 = takeFull(getUnderPriceProducts(499).filter(isDeal), 10);
  const under999 = takeFull(products.filter((p) => p.price >= 499 && p.price < 999 && isDeal(p)), 10);
  const beauty = takeFull(getProductsByCategory('beauty'), 5);
  const fashion = takeFull(getProductsByCategory('fashion'), 5);
  const homeWellness = takeFull([...getProductsByCategory('home'), ...getProductsByCategory('wellness')], 5);
  /* Top discounts run AFTER the category rails: its pool is every deal, so
     running it first eats the fashion/beauty products to their cap and
     starves the category rails (fashion came out empty in the first pass).
     Out-of-stock products are excluded here — a deal you cannot buy is not
     a deal (stock checked 7 Dec 2026; they still show elsewhere, badged). */
  const topDeals = takeFull([...products].filter((p) => isDeal(p) && p.stockStatus !== 'out').sort((a, b) => b.discount - a.discount), 10);
  const moreDeals = takeFull(products.filter((p) => !featured.some((f) => f.id === p.id) && isDeal(p)), 10);
  /* Curated edits — real filters over the live catalogue, nothing invented.
     The card image is the first item from the edit's lead category (an
     outfit for the wedding edit) — never a backpack or luggage shot. */
  const curatedEdits = [
    { key: 'wedding', title: 'Wedding guest under ₹1,499', subtitle: 'Ethnic wear, bags & heels that photograph beautifully.', cats: ['fashion', 'bags', 'footwear'], max: 1499 },
    { key: 'office', title: 'Office wear under ₹999', subtitle: 'Clean, comfortable workwear — kurtas, co-ords & a work bag.', cats: ['fashion', 'bags'], max: 999 },
    { key: 'skincare', title: 'Beginner skincare under ₹1,500', subtitle: 'Cleanse, treat, protect — start simple, under ₹1,500.', cats: ['beauty'], max: 1500 },
  ].map((e) => {
    const items = products.filter((p) => e.cats.includes(p.category) && p.price <= e.max);
    const lead = items.find((p) => p.id !== heroDeal?.id && p.category === e.cats[0])
      ?? items.find((p) => p.id !== heroDeal?.id) ?? items[0];
    return { ...e, image: lead?.image ?? '' };
  });
  const maxDiscount = getMaxDiscount();
  const storeCount = new Set(products.map((p) => p.affiliateSource)).size;
  /* Top brands by real max discount in the live catalogue — honest "Up to X% off".
     The discount is the max among products a shopper can actually buy: an
     out-of-stock product never contributes. The row is the top 8 deal brands,
     PLUS any brand whose products are all out of stock — those tiles stay
     visible (the brand still exists) but carry no discount claim at all,
     just a neutral "Shop the collection" line. */
  const brandStats = Array.from(
    products.reduce((m, p) => {
      const cur = m.get(p.brand) ?? { discount: 0, buyable: false };
      if (p.stockStatus !== 'out') {
        cur.buyable = true;
        cur.discount = Math.max(cur.discount, p.discount);
      }
      return m.set(p.brand, cur);
    }, new Map<string, { discount: number; buyable: boolean }>())
  ).map(([brand, { discount, buyable }]) => ({ brand, discount, buyable }));
  const brandRow = [
    ...brandStats.filter((b) => b.buyable).sort((a, b) => b.discount - a.discount).slice(0, 8),
    ...brandStats.filter((b) => !b.buyable).sort((a, b) => a.brand.localeCompare(b.brand)),
  ].map(({ brand, discount }) => ({ brand, discount }));
  const visibleCategories = getVisibleCategories();

  /* Hero — full-width offer banner led by a beauty bestseller with a real
     discount (never baby nappies for a women's fashion & beauty shop).
     heroDeal is picked above (before the rails) so it never repeats in them. */
  const heroSrc = heroDeal ? (sourceLabels[heroDeal.affiliateSource] ?? { label: 'Buy Now', color: '#B3164C' }) : null;
  const heroSavings = heroDeal ? heroDeal.originalPrice - heroDeal.price : 0;

  return (
    <>
      <div className="rose-gradient text-ivory py-2.5 px-4 overflow-hidden">
        <div className="max-w-[1440px] mx-auto flex items-center justify-center gap-2 text-sm font-bold tracking-wide text-center flex-wrap">
          <Flame size={16} className="text-turmeric flex-shrink-0" />
          Hand-picked deals, price-checked this week
          <Flame size={16} className="text-turmeric flex-shrink-0" />
        </div>
      </div>

      {/* ============ HERO — full-width offer banner, beauty bestseller led ============ */}
      {heroDeal && heroSrc && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="relative overflow-hidden rounded-3xl rose-gradient text-ivory shadow-[0_24px_60px_-20px_rgba(43,20,32,0.45)]">
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-[380px] h-[380px] rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-24 -left-16 w-[300px] h-[300px] rounded-full bg-turmeric/25 blur-3xl" />
            </div>
            <div className="relative grid md:grid-cols-2 gap-8 md:gap-10 items-center px-6 py-10 sm:px-10 sm:py-12">
              <div className="space-y-5 animate-fade-up">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase">
                  <Sparkles size={13} className="text-turmeric" /> Deal of the day · Bestseller
                </span>
                <h1 className="font-display text-4xl leading-[1.05] sm:text-5xl font-semibold tracking-tight">
                  Glow up, <span className="text-turmeric">gorgeous.</span>
                </h1>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-turmeric">{heroDeal.brand}</p>
                  <Link href={`/products/${heroDeal.id}`} className="hover:underline underline-offset-4 decoration-white/50">
                    <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug mt-1">{heroDeal.name}</h2>
                  </Link>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-0.5 bg-white text-ink text-[11px] font-bold px-1.5 py-0.5 rounded">
                    {heroDeal.rating.toFixed(1)} <Star size={9} className="fill-terracotta text-terracotta" />
                  </span>
                  <span className="text-xs text-ivory/80">({heroDeal.reviews.toLocaleString('en-IN')} reviews on {heroSrc.label})</span>
                </div>
                <div className="flex items-baseline gap-2 flex-wrap font-mono-price">
                  <span className="text-3xl sm:text-4xl font-semibold">₹{heroDeal.price.toLocaleString('en-IN')}</span>
                  {heroDeal.discount > 0 && (
                    <>
                      <span className="text-ivory/60 line-through">₹{heroDeal.originalPrice.toLocaleString('en-IN')}</span>
                      <span className="text-sm font-bold text-turmeric">{heroDeal.discount}% off</span>
                    </>
                  )}
                </div>
                {heroSavings > 0 && (
                  <p className="text-sm font-medium text-turmeric">You save ₹{heroSavings.toLocaleString('en-IN')}</p>
                )}
                <p className="text-sm text-ivory/80">सही दाम, सही सामान — हर हफ़्ते जाँचा हुआ।</p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href={heroDeal.affiliateUrl} target="_blank" rel="noopener noreferrer sponsored"
                    className="btn-press inline-flex items-center justify-center gap-1.5 rounded-full px-7 py-3.5 text-sm font-bold text-ink bg-white hover:bg-turmeric transition-colors duration-200">
                    View on {heroSrc.label} <ArrowRight size={16} />
                  </a>
                  <Link href={`/products/${heroDeal.id}`} className="inline-flex items-center justify-center gap-1.5 rounded-full px-7 py-3.5 text-sm font-semibold text-ivory border-2 border-white/40 hover:border-white transition-colors duration-200">
                    Details
                  </Link>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ivory/75 pt-1">
                  <span className="inline-flex items-center gap-1.5"><ShieldCheck size={16} className="text-turmeric" /> Verified links</span>
                  <span className="inline-flex items-center gap-1.5"><SearchIcon size={16} className="text-turmeric" /> Price-checked</span>
                  <span className="inline-flex items-center gap-1.5"><Clock3 size={16} className="text-turmeric" /> Updated weekly</span>
                </div>
              </div>
              <Link href={`/products/${heroDeal.id}`} className="animate-fade-up block rounded-2xl bg-white p-4 sm:p-6 shadow-2xl" style={{ animationDelay: '.12s' }}>
                <span className="relative block aspect-square">
                  <ProductImage src={heroDeal.image} alt={heroDeal.name} fill sizes="(max-width:768px) 90vw, 45vw" className="object-contain" priority />
                </span>
              </Link>
            </div>
          </div>

          {/* Honest stats — computed from the live catalogue, never hardcoded.
              No product counts are shown anywhere (owner: never show how many
              products a category — or the site — has). */}
          <dl className="grid grid-cols-2 gap-4 pt-6 max-w-2xl">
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
        </section>
      )}

      {/* Category circles — quick access */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-6">
        <p className="eyebrow mb-4">Browse categories</p>
        <div className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar fade-x-scroll pb-2">
          {visibleCategories.map((cat) => (
            <Link key={cat.id} href={`/category/${cat.slug}`} className="group flex flex-col items-center gap-2 shrink-0 w-[84px] sm:w-[96px]">
              <span className="relative w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full overflow-hidden bg-white border-2 border-white shadow-md ring-1 ring-stone-dark/40 transition-all duration-300 group-hover:ring-terracotta group-hover:shadow-lg group-hover:-translate-y-0.5">
                <ProductImage src={cat.image} alt={cat.name} fill sizes="80px" className="object-contain p-1.5 bg-white transition-transform duration-300 group-hover:scale-110" />
              </span>
              <span className="text-xs font-semibold text-ink text-center leading-tight group-hover:text-terracotta transition-colors duration-200">{cat.name.split('&')[0].trim()}</span>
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

      <div className="max-w-[1440px] mx-auto px-4 py-2"><AdBanner /></div>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Browse" title="Shop by category" href="/products" /></Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {visibleCategories.map((cat, i) => {
            const catDiscount = getCategoryMaxDiscount(cat.id);
            return (
            <Reveal key={cat.id} delay={i * 60}>
              <Link href={`/category/${cat.slug}`} className="card-lift group relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(43,20,32,0.10)] hover:shadow-[0_16px_36px_rgba(43,20,32,0.18)] aspect-[4/3] block bg-white">
                <ProductImage src={cat.image} alt={cat.name} fill sizes="(max-width:640px) 50vw,(max-width:1024px) 33vw,25vw" className="object-contain p-4 bg-white transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <span className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center text-lg shadow-sm">{cat.emoji}</span>
                {catDiscount > 0 && (
                  <span className="absolute top-3 right-3 bg-terracotta text-ivory text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                    {catDiscount}% OFF
                  </span>
                )}
                <div className="absolute bottom-4 left-4 text-ivory">
                  <p className="font-bold text-base">{cat.name.split('&')[0].trim()}</p>
                </div>
              </Link>
            </Reveal>
          );})}
        </div>
      </section>

      {/* Shop by brand — Nykaa-style brand row, "Up to X% off" from real live data */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Top brands" title="Shop by brand" href="/products" /></Reveal>
        <BrandRow brands={brandRow} />
      </section>

      <section className="bg-jewel-light/50 py-10 sm:py-12 border-y border-stone">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Trending now" title="Bestsellers & top picks" href="/products?filter=bestseller" linkLabel="See all" tone="text-jewel" /></Reveal>
          <div className={denseGrid}>
            {trending.map((p, i) => (
              <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} priority={i<5} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4"><AdInFeed /></div>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Budget picks" title="Everything under ₹499" href="/products?max=499" linkLabel="See all" tone="text-jewel" /></Reveal>
        <div className={denseGrid}>
          {under499.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
        </div>
      </section>

      <section className="bg-jewel-light/50 py-10 sm:py-12 border-y border-stone">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Budget picks" title="Great finds under ₹999" href="/products?min=500&max=999" linkLabel="See all" tone="text-jewel" /></Reveal>
          <div className={denseGrid}>
            {under999.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-terracotta-light/40 py-10 sm:py-12 border-y border-stone">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Limited time" title="Today's best deals" href="/products?filter=deal" linkLabel="All deals" /></Reveal>
          <div className={denseGrid}>
            {topDeals.map((p, i) => (
              <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Curated edits — real deals, grouped by occasion & budget */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Curated edits" title="Shop by occasion" href="/products" /></Reveal>
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
          {curatedEdits.map((e, i) => (
            <Reveal key={e.key} delay={i * 80}>
              <Link href={`/products?edit=${e.key}`} className="card-lift group relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(43,20,32,0.10)] hover:shadow-[0_16px_36px_rgba(43,20,32,0.18)] aspect-[4/3] block bg-white">
                {e.image && (
                  <ProductImage src={e.image} alt={e.title} fill sizes="(max-width:640px) 100vw, 33vw" className="object-contain p-4 bg-white transition-transform duration-500 group-hover:scale-105" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-ivory">
                  <p className="font-display text-xl font-bold leading-tight">{e.title}</p>
                  <p className="text-xs opacity-80 mt-1">{e.subtitle}</p>
                  {/* No counts anywhere (owner: never show how many products an
                      edit — or a category — has). Just a plain CTA. */}
                  <p className="text-xs font-bold text-turmeric mt-2 inline-flex items-center gap-1">
                    Shop the edit <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Beauty" title="Skincare & makeup" href="/category/beauty-skincare" /></Reveal>
        <div className={denseGrid}>
          {beauty.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
        </div>
      </section>

      <section className="bg-jewel-light/50 py-10 sm:py-12 border-y border-stone">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Fashion" title="Ethnic wear & more" href="/category/fashion-clothing" tone="text-jewel" /></Reveal>
          <div className={denseGrid}>
            {fashion.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
          </div>
        </div>
      </section>

      {homeWellness.length > 0 && (
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Reveal><SectionHeader eyebrow="Home & wellness" title="Home & wellness essentials" href="/products" /></Reveal>
        <div className={denseGrid}>
          {homeWellness.map((p, i) => <Reveal key={p.id} delay={(i % 5) * 60}><ProductCard product={p} /></Reveal>)}
        </div>
      </section>
      )}

      <section className="bg-ink text-ivory py-10 sm:py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal><SectionHeader eyebrow="Keep exploring" title="More deals you'll love" href="/products" linkLabel="Shop all deals" dark /></Reveal>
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

      <div className="max-w-[1440px] mx-auto px-4 py-8"><AdBanner /></div>
    </>
  );
}
