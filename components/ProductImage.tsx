'use client';
import { useState, useEffect, useRef } from 'react';
import Image, { type ImageProps } from 'next/image';

const FALLBACK_SRC = '/placeholder-product.jpg';

/**
 * Drop-in replacement for next/image:
 * - swaps to a branded placeholder if the original image fails to load
 * - fades the image in smoothly once loaded (no sudden pop)
 * - priority images start visible (no opacity-0 phase) so the main product
 *   photo renders on first paint instead of a blank white box
 * - a cached image that finished loading before hydration is detected via
 *   `complete`, so the fade can never get stuck hidden if onLoad was missed
 */
export default function ProductImage(props: ImageProps) {
  const [src, setSrc] = useState(props.src);
  /* Priority images are fetched eagerly — never hide them behind the fade. */
  const [loaded, setLoaded] = useState(Boolean(props.priority));
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src]);

  return (
    <Image
      {...props}
      ref={imgRef}
      src={src}
      onError={() => setSrc(FALLBACK_SRC)}
      onLoad={() => setLoaded(true)}
      className={`${props.className ?? ''} img-fade${loaded ? ' img-loaded' : ''}`}
    />
  );
}
