import Link from 'next/link';
import ProductImage from './ProductImage';
import TagBadge from './TagBadge';
import WishlistButton from './WishlistButton';
import { Star, ArrowUpRight } from 'lucide-react';
import type { Product } from '@/lib/data';
import { sourceLabels } from '@/lib/data';
import { getMerchantPolicy } from '@/lib/merchant-policies';

/** Prices are the 7 Dec 2026 snapshot from the demand check — shown honestly on every card. */
export const PRICE_CHECKED_LABEL = 'Price checked 7 Dec 2026';

const badgeConfig: Record<string, { label: string; dark?: boolean }> = {
  bestseller: { label: 'Bestseller', dark: true },
  trending:   { label: 'Trending' },
  new:        { label: 'New' },
  deal:       { label: 'Deal' },
};

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const src = sourceLabels[product.affiliateSource] ?? { label: 'Buy Now', color: '#B3164C' };
  const badge = product.badge ? badgeConfig[product.badge] : null;
  const policy = getMerchantPolicy(product.affiliateSource);
  const savings = product.originalPrice - product.price;
  const hasDiscount = product.discount > 0 && savings > 0;
  /* Out of stock (verified 7 Dec 2026 on the merchant page): no active buy
     button, no "You save" and no COD line — a shopper must not click through
     to a product flagged out of stock. In-stock cards are unchanged. */
  const isOut = product.stockStatus === 'out';
  /* Fashion model shots get a taller 4:5 frame so the full model shows;
     pack shots stay square with generous padding. object-contain everywhere —
     never crop a product or a model's head/feet. */
  const tallFrame = product.category === 'fashion';

  return (
    <article className="product-card bg-white rounded-2xl overflow-hidden border border-stone-dark flex flex-col h-full">
      <Link href={`/products/${product.id}`} className={`relative block overflow-hidden ${tallFrame ? 'aspect-[4/5]' : 'aspect-square'} bg-white`}>
        <ProductImage
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:640px) 50vw,(max-width:1024px) 33vw,(max-width:1280px) 25vw,20vw"
          className="product-img object-contain p-3"
          priority={priority}
        />
        {/* Editorial badge (Bestseller/Trending) is not a discount claim, so it
            stays; the "-% off" badge is hidden for out-of-stock products —
            a discount on something you cannot buy is a contradiction. */}
        {(badge || (hasDiscount && !isOut)) && (
          <TagBadge label={badge ? badge.label : `-${product.discount}%`} dark={badge?.dark} />
        )}
        {/* Stock badge — verified 7 Dec 2026 on the merchant page. 'unknown'
            (Amazon cloud-blocked / variant mismatch) shows NO badge at all. */}
        {product.stockStatus === 'out' && (
          <span className={`absolute left-2.5 z-10 rounded-full px-2.5 py-1 text-[11px] font-bold leading-none tracking-wide shadow-sm bg-ink text-ivory ${badge ? 'top-11' : 'top-2.5'}`}>
            Out of stock
          </span>
        )}
        <WishlistButton productId={product.id} productName={product.name} />
      </Link>
      <div className="p-3.5 flex flex-col flex-1 gap-1.5 border-t border-stone-dark/60">
        <span className="text-[11px] font-semibold text-terracotta uppercase tracking-wide line-clamp-1">{product.brand}</span>
        <Link href={`/products/${product.id}`} className="hover:text-terracotta transition-colors duration-200">
          <h3 className="font-medium text-sm line-clamp-2 leading-snug text-ink min-h-[2.5rem]">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-0.5 bg-[#067d3b] text-white text-[11px] font-bold px-1.5 py-0.5 rounded">
            {product.rating.toFixed(1)} <Star size={9} className="fill-white text-white" />
          </span>
          <span className="text-xs text-ink-soft">({product.reviews.toLocaleString('en-IN')} on {policy.label})</span>
        </div>
        <div className="flex items-baseline gap-1.5 flex-wrap font-mono-price">
          <span className="text-base font-semibold text-ink">₹{product.price.toLocaleString('en-IN')}</span>
          {/* Struck-through MRP + "% off" are discount advertising — hidden for
              out-of-stock products, whose price is shown plainly. */}
          {hasDiscount && !isOut && (
            <>
              <span className="text-xs text-ink-soft/60 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
              <span className="text-xs font-bold text-[#067d3b]">{product.discount}% off</span>
            </>
          )}
        </div>
        <p className="text-[11px] text-ink-soft">
          {isOut ? (
            <>Out of stock · checked {product.stockChecked}</>
          ) : hasDiscount ? (
            <>
              <span className="font-semibold text-jewel">You save ₹{savings.toLocaleString('en-IN')}</span>
              {' '}· {PRICE_CHECKED_LABEL}
            </>
          ) : (
            PRICE_CHECKED_LABEL
          )}
        </p>
        {!isOut && (
          <p className="text-[11px] text-ink-soft">
            {policy.returns} · COD available — on {policy.label}
          </p>
        )}
        <div className="flex-1" />
        {isOut ? (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="btn-press flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-ivory text-sm font-semibold opacity-60 cursor-not-allowed"
            style={{ backgroundColor: src.color }}
          >
            Out of stock
          </button>
        ) : (
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-press flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-ivory text-sm font-semibold hover:opacity-90 transition-opacity duration-200"
            style={{ backgroundColor: src.color }}
            aria-label={`Buy ${product.name} on ${src.label}`}
          >
            View on {src.label} <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
