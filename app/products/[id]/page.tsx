import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductImage from '@/components/ProductImage';
import Link from 'next/link';
import { Star, Shield, Truck, RotateCcw, ArrowUpRight, ChevronRight, Check, Banknote, Gift } from 'lucide-react';
import { getProductById, getRelatedProducts, sourceLabels, products, categories, type Product } from '@/lib/data';
import { getMerchantPolicy } from '@/lib/merchant-policies';
import ProductCard from '@/components/ProductCard';
import { PRICE_CHECKED_LABEL } from '@/components/ProductCard';
import TagBadge from '@/components/TagBadge';
import SectionHeader from '@/components/SectionHeader';
import RecordView from '@/components/RecordView';
import WishlistButton from '@/components/WishlistButton';
import Reveal from '@/components/Reveal';
import { AdSidebar, AdInFeed } from '@/components/AdSense';

interface Props { params: { id: string } }

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

// Any product ID not returned above will immediately 404 instead of
// attempting an on-demand render (which can briefly serve a 200 status).
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductById(params.id);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.name} – ₹${product.price} | NuventoShop`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image, width: 800, height: 800, alt: product.name }],
    },
  };
}

const badgeLabel: Record<string, string> = { bestseller: 'Bestseller', trending: 'Trending', new: 'New', deal: 'Deal' };

export default function ProductDetailPage({ params }: Props) {
  const product = getProductById(params.id);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const src = sourceLabels[product.affiliateSource] ?? { label: 'Buy Now', color: '#B3164C' };
  const savings = product.originalPrice - product.price;
  const category = categories.find((c) => c.id === product.category);
  const policy = getMerchantPolicy(product.affiliateSource);

  /* "Complete the look" — from NuventoShop's own catalogue only.
     Fashion outfits pair ONLY with genuinely matching accessories: a kurta
     set goes with heels/sandals or a sling/satchel/clutch — never with a
     backpack, luggage, running shoes or other utility gear. A backpack is
     utility, not an outfit piece, so it gets no rail at all. Beauty is
     routine-ordered (cleanse → treat → protect → makeup). Never a claim
     about merchant co-purchase data, never a bundle price (no cart). If no
     good match exists, the rail is hidden entirely. */
  const LUGGAGE_TAGS = ['backpack', 'travel', 'laptop', 'running', 'sports', 'sneakers'];
  const OUTFIT_ACCESSORY_TAGS = ['heels', 'sandals', 'sling', 'clutch', 'satchel', 'handbag'];
  /* Substring match: tags read 'sling bag' / 'block heels', not bare 'sling' / 'heels'. */
  const isLuggage = (x: Product) => x.tags.some((t) => LUGGAGE_TAGS.some((k) => t.includes(k)));
  const isOutfitAccessory = (x: Product) => x.tags.some((t) => OUTFIT_ACCESSORY_TAGS.some((k) => t.includes(k)));
  const routineRank = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('wash') || n.includes('cleans')) return 0;
    if (n.includes('serum')) return 1;
    if (n.includes('sunscreen') || n.includes('moistur')) return 2;
    if (n.includes('foundation')) return 3;
    if (n.includes('kajal') || n.includes('lipstick') || n.includes('lip ')) return 4;
    return 5;
  };
  const completeLook = (() => {
    /* Every branch excludes out-of-stock products — a recommendation must
       never offer something a shopper cannot buy. If a branch ends up
       empty, the rail is hidden (the section only renders when length > 0). */
    const buyable = (x: Product) => x.stockStatus !== 'out';
    if (product.category === 'beauty') {
      return products
        .filter((x) => x.category === 'beauty' && x.id !== product.id && buyable(x))
        .sort((a, b) => routineRank(a.name) - routineRank(b.name) || a.price - b.price)
        .slice(0, 4);
    }
    if (isLuggage(product)) return [];
    const inBand = (x: Product) => x.price >= product.price * 0.5 && x.price <= product.price * 2;
    const byDiscount = (a: Product, b: Product) => b.discount - a.discount;
    if (product.category === 'fashion') {
      return products
        .filter((x) => (x.category === 'bags' || x.category === 'footwear') && isOutfitAccessory(x) && !isLuggage(x) && inBand(x) && buyable(x))
        .sort(byDiscount)
        .slice(0, 4);
    }
    if (product.category === 'bags') {
      return products
        .filter((x) => (x.category === 'fashion' || (x.category === 'footwear' && isOutfitAccessory(x))) && inBand(x) && buyable(x))
        .sort(byDiscount)
        .slice(0, 4);
    }
    if (product.category === 'footwear') {
      return products
        .filter((x) => (x.category === 'fashion' || (x.category === 'bags' && isOutfitAccessory(x) && !isLuggage(x))) && inBand(x) && buyable(x))
        .sort(byDiscount)
        .slice(0, 4);
    }
    return [];
  })();
  const completeTitle = product.category === 'beauty' ? 'Complete your routine' : 'Complete the look';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
    brand: { '@type': 'Brand', name: product.brand },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'INR',
      /* Stock is the 7 Dec 2026 merchant check. 'unknown' (Amazon
         cloud-blocked / variant mismatch) omits availability entirely —
         never claim a stock status we did not verify. */
      ...(product.stockStatus !== 'unknown' && {
        availability: product.stockStatus === 'in'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      }),
      url: product.affiliateUrl,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RecordView productId={product.id} />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex items-center gap-2 text-sm text-ink-soft mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-terracotta transition-colors duration-200">Home</Link>
          <ChevronRight size={14} />
          <Link href="/products" className="hover:text-terracotta transition-colors duration-200">Products</Link>
          <ChevronRight size={14} />
          {category && (
            <>
              <Link href={`/category/${category.slug}`} className="hover:text-terracotta transition-colors duration-200 hidden sm:inline">{category.name}</Link>
              <ChevronRight size={14} className="hidden sm:inline" />
            </>
          )}
          <span className="text-ink font-medium line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1 animate-fade-up">
            <div className="relative rounded-2xl overflow-hidden bg-white aspect-square border border-stone-dark shadow-[0_12px_32px_-12px_rgba(43,20,32,0.18)]">
              <ProductImage
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-6"
                priority
              />
              {/* Editorial badge stays (not a discount claim); the "-% off"
                  badge is hidden for out-of-stock products. */}
              {(product.badge || (product.discount > 0 && product.stockStatus !== 'out')) && (
                <TagBadge label={product.badge ? badgeLabel[product.badge] : `-${product.discount}%`} />
              )}
              {product.stockStatus === 'out' && (
                <span className={`absolute left-2.5 z-10 rounded-full px-2.5 py-1 text-[11px] font-bold leading-none tracking-wide shadow-sm bg-ink text-ivory ${product.badge ? 'top-11' : 'top-2.5'}`}>
                  Out of stock
                </span>
              )}
              <WishlistButton productId={product.id} productName={product.name} />
            </div>

            <div className="mt-4 hidden lg:block">
              <AdSidebar />
            </div>
          </div>

          <div className="lg:col-span-1 space-y-5 animate-fade-up" style={{ animationDelay: '.1s', animationFillMode: 'backwards' }}>
            <div>
              <span className="text-xs font-semibold text-terracotta uppercase tracking-widest">{product.brand}</span>
              <h1 className="font-display text-2xl font-semibold text-ink mt-1 leading-snug">{product.name}</h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 bg-turmeric-light border border-turmeric/40 px-3 py-1 rounded-full">
                <Star size={14} className="text-turmeric fill-turmeric" />
                <span className="text-sm font-semibold text-ink">{product.rating}</span>
              </div>
              <span className="text-sm text-ink-soft">{product.reviews.toLocaleString('en-IN')} ratings on {policy.label}</span>
              <a href={product.affiliateUrl} target="_blank" rel="noopener noreferrer sponsored"
                className="text-sm font-medium text-terracotta hover:underline underline-offset-2 transition-colors duration-200">
                See reviews on {policy.label} ↗
              </a>
            </div>

            <div className="bg-white rounded-2xl p-5 space-y-1.5 border border-stone-dark shadow-sm">
              <div className="flex items-baseline gap-3 font-mono-price">
                <span className="text-3xl font-semibold text-ink">₹{product.price.toLocaleString('en-IN')}</span>
                {/* Discount advertising (struck-through MRP, "% off", "You save")
                    is hidden for out-of-stock products — a discount on something
                    you cannot buy is a contradiction. Price shown plainly. */}
                {product.discount > 0 && savings > 0 && product.stockStatus !== 'out' && (
                  <>
                    <span className="text-ink-soft/60 line-through text-lg">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                    <span className="text-sm font-bold text-[#067d3b]">{product.discount}% off</span>
                  </>
                )}
              </div>
              {savings > 0 && product.stockStatus !== 'out' && (
                <p className="text-jewel font-medium text-sm">
                  You save ₹{savings.toLocaleString('en-IN')} ({product.discount}% off)
                </p>
              )}
              <p className="text-[11px] text-ink-soft/70">
                {PRICE_CHECKED_LABEL} · verify the price on {policy.label} before buying
              </p>
            </div>

            <div>
              <h2 className="font-medium text-ink mb-2">Product description</h2>
              <p className="text-ink-soft text-sm leading-relaxed">{product.description}</p>
            </div>

            <div>
              <h2 className="font-medium text-ink mb-2">Key features</h2>
              <ul className="space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <Check size={15} className="text-jewel mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.tags.map((t) => (
                <Link
                  key={t}
                  href={`/search?q=${encodeURIComponent(t)}`}
                  className="text-xs bg-stone hover:bg-jewel-light hover:text-jewel text-ink-soft px-3 py-1 rounded-full transition-colors"
                >
                  #{t}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1 space-y-4 animate-fade-up" style={{ animationDelay: '.2s', animationFillMode: 'backwards' }}>
            <div className="bg-white rounded-2xl border border-stone-dark p-6 sticky top-24 space-y-5 shadow-[0_12px_32px_-12px_rgba(43,20,32,0.18)]">
              <div className="text-center">
                <p className="text-ink-soft text-sm mb-1">Available on</p>
                <span className="text-xl font-display font-semibold" style={{ color: src.color }}>{src.label}</span>
              </div>

              <div className="space-y-2 text-sm font-mono-price">
                <div className="flex justify-between"><span className="text-ink-soft font-sans">Price</span><span className="font-semibold text-ink">₹{product.price.toLocaleString('en-IN')}</span></div>
                {savings > 0 && product.stockStatus !== 'out' && (
                  <div className="flex justify-between"><span className="text-ink-soft font-sans">You save</span><span className="text-jewel font-semibold">₹{savings.toLocaleString('en-IN')}</span></div>
                )}
                {/* Stock is the 7 Dec 2026 merchant check. 'unknown' shows no
                    stock row at all — never a guessed status. */}
                {product.stockStatus !== 'unknown' && (
                  <>
                    <div className="flex justify-between"><span className="text-ink-soft font-sans">Stock</span><span className={product.stockStatus === 'in' ? 'text-jewel font-semibold font-sans' : 'text-terracotta font-semibold font-sans'}>{product.stockStatus === 'in' ? `In stock at ${policy.label}` : 'Out of stock'}</span></div>
                    <p className="text-right text-[11px] text-ink-soft/70 -mt-1">Stock checked {product.stockChecked}</p>
                  </>
                )}
              </div>

              {product.stockStatus === 'out' ? (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="btn-press flex items-center justify-center gap-2 w-full py-4 rounded-lg text-ivory text-base font-medium opacity-60 cursor-not-allowed"
                  style={{ backgroundColor: src.color }}
                >
                  Out of stock on {src.label}
                </button>
              ) : (
                <a
                  href={product.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="btn-press btn-sheen flex items-center justify-center gap-2 w-full py-4 rounded-lg text-ivory text-base font-medium transition-all hover:opacity-90"
                  style={{ backgroundColor: src.color }}
                >
                  View on {src.label}
                  <ArrowUpRight size={16} />
                </a>
              )}

              <p className="text-center text-xs text-ink-soft/70">
                {product.stockStatus === 'out'
                  ? `Currently unavailable on ${src.label}`
                  : `Clicking takes you to ${src.label} — secure checkout`}
              </p>

              <div className="space-y-2.5 pt-3 border-t border-stone">
                {[
                  { Icon: RotateCcw, label: policy.returns },
                  { Icon: Shield, label: policy.genuine },
                  /* COD and free-shipping only apply to a purchase that can
                     happen — hidden when the product is out of stock. */
                  ...(product.stockStatus !== 'out' && policy.cod ? [{ Icon: Banknote, label: 'COD available' }] : []),
                  ...(product.stockStatus !== 'out' ? [{ Icon: Truck, label: policy.freeDelivery }] : []),
                  ...(policy.gift ? [{ Icon: Gift, label: policy.gift }] : []),
                ].map(({ Icon, label }) => (
                  <div key={label} className="flex items-center gap-2.5 text-sm text-ink-soft">
                    <Icon size={16} className="text-terracotta flex-shrink-0" />
                    {label}
                    <span className="text-xs text-ink-soft/60">— on {policy.label}</span>
                  </div>
                ))}
                <p className="text-[11px] text-ink-soft/70 leading-relaxed pt-1">
                  Delivery, returns and payment are handled by {policy.label} — NuventoShop only links you there.
                </p>
              </div>

              <p className="text-xs text-ink-soft/70 text-center leading-relaxed bg-stone/50 rounded-lg p-2">
                <strong className="text-ink-soft">Affiliate Disclosure:</strong> We earn a commission at no extra cost to you.{' '}
                <Link href="/affiliate-disclosure" className="underline">Learn more</Link>
              </p>
            </div>
          </div>
        </div>

        {completeLook.length > 0 && (
          <section className="mt-14">
            <SectionHeader eyebrow="Pairs well with" title={completeTitle} />
            <p className="-mt-3 mb-6 text-sm text-ink-soft">Picked from our own catalogue — same style, similar price. No bundle, no extra charge.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {completeLook.map((p, i) => (
                <Reveal key={p.id} delay={i * 60}><ProductCard product={p} /></Reveal>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-14">
            <SectionHeader eyebrow="More from this category" title="Similar products" />
            <AdInFeed className="mb-6" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 60}><ProductCard product={p} /></Reveal>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky buy bar — desktop already has the sidebar CTA in view */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-stone-dark px-4 py-3 flex items-center gap-3 shadow-[0_-4px_16px_rgba(28,20,16,0.08)]">
        <div className="flex-1 min-w-0">
          <p className="font-mono-price font-semibold text-ink text-lg leading-none">₹{product.price.toLocaleString('en-IN')}</p>
          {savings > 0 && product.stockStatus !== 'out' && (
            <p className="text-xs text-jewel font-medium mt-0.5">Save ₹{savings.toLocaleString('en-IN')}</p>
          )}
        </div>
        {product.stockStatus === 'out' ? (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="btn-press flex items-center justify-center gap-1.5 px-6 py-3 rounded-full text-ivory text-sm font-medium flex-shrink-0 opacity-60 cursor-not-allowed"
            style={{ backgroundColor: src.color }}
          >
            Out of stock on {src.label}
          </button>
        ) : (
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-press flex items-center justify-center gap-1.5 px-6 py-3 rounded-full text-ivory text-sm font-medium flex-shrink-0"
            style={{ backgroundColor: src.color }}
          >
            View on {src.label}
          </a>
        )}
      </div>
      <div className="lg:hidden h-20" aria-hidden="true" />
    </>
  );
}
