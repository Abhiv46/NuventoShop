'use client';
import { useEffect } from 'react';
import { addRecentlyViewed } from '@/lib/wishlist';

/** Records a product view in localStorage. Renders nothing. */
export default function RecordView({ productId }: { productId: string }) {
  useEffect(() => {
    addRecentlyViewed(productId);
  }, [productId]);
  return null;
}
