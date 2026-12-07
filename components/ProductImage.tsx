'use client';
import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';

const FALLBACK_SRC = '/placeholder-product.jpg';

/**
 * Drop-in replacement for next/image:
 * - swaps to a branded placeholder if the original image fails to load
 * - fades the image in smoothly once loaded (no sudden pop)
 */
export default function ProductImage(props: ImageProps) {
  const [src, setSrc] = useState(props.src);
  const [loaded, setLoaded] = useState(false);

  return (
    <Image
      {...props}
      src={src}
      onError={() => setSrc(FALLBACK_SRC)}
      onLoad={() => setLoaded(true)}
      className={`${props.className ?? ''} img-fade${loaded ? ' img-loaded' : ''}`}
    />
  );
}
