'use client';
import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { isWishlisted, toggleWishlist } from '@/lib/wishlist';

/** Heart toggle — saved in localStorage on this device, no login. */
export default function WishlistButton({ productId, productName }: { productId: string; productName: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isWishlisted(productId));
  }, [productId]);

  return (
    <button
      type="button"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSaved(toggleWishlist(productId)); }}
      aria-label={saved ? `Remove ${productName} from saved items` : `Save ${productName} to saved items`}
      aria-pressed={saved}
      className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow-sm ring-1 ring-stone-dark/40 transition-transform duration-200 hover:scale-110 active:scale-95"
    >
      <Heart size={15} className={saved ? 'text-terracotta fill-terracotta' : 'text-ink-soft'} />
    </button>
  );
}
