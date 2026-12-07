import type { Metadata } from 'next';
import Link from 'next/link';
import StaticPage from '@/components/StaticPage';

export const metadata: Metadata = { title: 'Affiliate Disclosure', description: 'NuventoShop affiliate disclosure and commission policy.' };

export default function AffiliateDisclosurePage() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Affiliate Disclosure"
      intro="NuventoShop is an affiliate website. This page explains, in plain language, how that works and what it means for you."
    >
      <h2>How we earn</h2>
      <p>
        Our product links go through an affiliate network (EarnKaro) that works with Amazon,
        Flipkart, Myntra and Nykaa. When you click a link on NuventoShop and buy something on the
        retailer&apos;s site, we may earn a commission — at no extra cost to you. The price you pay
        is exactly the same whether you use our link or go to the store directly.
      </p>

      <h2>What we recommend</h2>
      <p>
        We only list products we genuinely believe offer good value. Our picks are never influenced
        by the commission — a product gets listed because the deal is good, not because it pays more.
      </p>

      <h2>What we don&apos;t do</h2>
      <ul>
        <li>We don&apos;t sell anything ourselves, and we never take your payment details.</li>
        <li>We don&apos;t inflate prices or hide the MRP — the price, MRP and discount shown are the ones we found on the retailer&apos;s site.</li>
        <li>We don&apos;t mark anything as sponsored unless it actually is. Sponsored content, if any, will always be clearly labelled.</li>
      </ul>

      <h2>Questions</h2>
      <p>
        If you have any questions about our affiliate relationships, please reach us through our{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    </StaticPage>
  );
}
