import type { Metadata } from 'next';
import Link from 'next/link';
import StaticPage from '@/components/StaticPage';

export const metadata: Metadata = { title: 'Terms of Service', description: 'NuventoShop terms of service.' };

export default function TermsPage() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Terms of Service"
      intro="By using NuventoShop, you agree to the following terms. They are written plainly — no fine print tricks."
    >
      <h2>Use of content</h2>
      <p>
        All content on this website is for informational purposes. Product prices, availability
        and details are the ones we last checked on the retailer&apos;s website, and they can change
        at any time. Always verify the details on the retailer&apos;s website before you buy.
      </p>

      <h2>Affiliate links</h2>
      <p>
        This website contains affiliate links. We may earn a commission from qualifying purchases,
        at no additional cost to you. See our{' '}
        <Link href="/affiliate-disclosure">Affiliate Disclosure</Link> for details.
      </p>

      <h2>No warranty</h2>
      <p>
        We strive for accuracy but do not guarantee that all product information, prices or
        availability shown is error-free or current. The retailer&apos;s page is the final source
        of truth for any purchase.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        NuventoShop is not responsible for purchases made through third-party retailer links,
        including product quality, shipping, returns or customer service issues — those are the
        retailer&apos;s responsibility.
      </p>

      <h2>Changes to terms</h2>
      <p>
        We may update these terms from time to time. Continued use of the site after an update
        constitutes acceptance of the updated terms.
      </p>
    </StaticPage>
  );
}
