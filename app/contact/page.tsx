import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, ArrowRight } from 'lucide-react';
import StaticPage from '@/components/StaticPage';

export const metadata: Metadata = { title: 'Contact Us', description: 'Get in touch with NuventoShop.' };

export default function ContactPage() {
  return (
    <StaticPage
      eyebrow="Contact us"
      title="We'd love to hear from you."
      intro="A deal that looks wrong, a product you'd like us to find, or a suggestion for the site — send it our way."
    >
      <div className="rounded-2xl border border-stone-dark bg-white p-6 shadow-sm flex items-start gap-4">
        <span className="flex w-11 h-11 shrink-0 items-center justify-center rounded-full bg-terracotta-light">
          <Mail size={20} className="text-terracotta" />
        </span>
        <div>
          <h2 className="!mt-0 !mb-1">Email</h2>
          <p className="!text-sm">
            Our official contact email is being set up. Until then, the fastest way to reach us is
            to browse the deals — and if a link or price is wrong, note the product name and check
            back soon; we review every listing weekly.
          </p>
        </div>
      </div>

      <h2>Before you write in</h2>
      <ul>
        <li>Orders, delivery and returns are handled by the retailer you bought from (Amazon, Flipkart, Myntra or Nykaa) — we can&apos;t track or change an order placed on their site.</li>
        <li>Prices change on the retailer&apos;s site. The price on our page is the one we last checked; the retailer&apos;s price at checkout is the final one.</li>
        <li>We don&apos;t sell anything ourselves — NuventoShop only links you to the store.</li>
      </ul>

      <p className="pt-2">
        <Link href="/products" className="btn btn-primary">
          Browse all deals <ArrowRight size={16} />
        </Link>
      </p>
    </StaticPage>
  );
}
