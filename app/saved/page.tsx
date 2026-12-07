import type { Metadata } from 'next';
import SavedItems from '@/components/SavedItems';

export const metadata: Metadata = {
  title: 'Saved Items',
  description: 'Deals you saved on NuventoShop — stored on your device, no account needed.',
};

export default function SavedPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <p className="eyebrow">Your wishlist</p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-1">Saved items</h1>
      <p className="text-ink-soft mt-2 mb-6">Your saved deals, on this device only. Prices are checked weekly — tap a deal to see today&apos;s price on the store.</p>
      <SavedItems />
    </div>
  );
}
