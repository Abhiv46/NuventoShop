import type { Metadata } from 'next';
import Link from 'next/link';
import StaticPage from '@/components/StaticPage';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'NuventoShop privacy policy and data handling practices.' };

export default function PrivacyPolicyPage() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="Last updated: 7 December 2026. NuventoShop is a small affiliate deals site. We collect as little as possible — here is exactly what that means."
    >
      <h2>Information we collect</h2>
      <p>
        We do not run user accounts, and we do not ask you for your name, address or payment
        details — purchases happen on the retailer&apos;s website, not on ours. The site may count
        page visits anonymously through its hosting provider so we can see which pages are useful.
        If you email us, we only use your message to answer it.
      </p>

      <h2>Cookies</h2>
      <p>
        We use cookies to keep the site working and, where advertising is enabled, to serve
        relevant ads through Google AdSense. You can disable cookies through your browser settings.
      </p>

      <h2>Third-party links</h2>
      <p>
        Our website contains affiliate links to third-party platforms (Amazon, Flipkart, Myntra,
        Nykaa). Clicking one takes you to their website, and their privacy policy applies there —
        we are not responsible for the privacy practices of external sites.
      </p>

      <h2>Google AdSense</h2>
      <p>
        Where ads are shown, Google AdSense may use cookies to serve ads based on your prior
        visits to this and other websites. You may opt out of personalised advertising by visiting
        Google&apos;s Ads Settings.
      </p>

      <h2>Contact us</h2>
      <p>
        If you have questions about this privacy policy, please reach us through our{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    </StaticPage>
  );
}
