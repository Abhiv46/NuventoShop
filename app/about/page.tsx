import type { Metadata } from 'next';
import Link from 'next/link';
import StaticPage from '@/components/StaticPage';

export const metadata: Metadata = { title: 'About Us', description: 'Learn more about NuventoShop — curated deals for women in India.' };

const steps = [
  { n: '01', t: 'We check the stores', d: 'Every week we look through Amazon, Flipkart, Myntra and Nykaa for products women actually buy — beauty, fashion, jewellery, home and more.' },
  { n: '02', t: 'We compare the price', d: 'We note the current price, the MRP and the discount, and only list a product when the deal is genuinely worth it.' },
  { n: '03', t: 'You buy on the store', d: 'Clicking a deal takes you straight to the retailer. You pay the same price as on their site — checkout, delivery and returns are all handled by them.' },
];

export default function AboutPage() {
  return (
    <StaticPage
      eyebrow="About NuventoShop"
      title="Deals worth your time, nothing else."
      intro="NuventoShop is a small, hand-run deals site for women in India. No algorithms, no sponsored placements — just products we checked ourselves and would recommend to a friend."
    >
      <p>
        We started NuventoShop with one simple frustration: finding a good deal online takes
        too long. Prices change, listings multiply, and &ldquo;best seller&rdquo; lists are often
        just ads. So we do the digging ourselves — across Amazon, Flipkart, Myntra and Nykaa —
        and put the best of what we find in one place.
      </p>

      <h2>How it works</h2>
      <div className="grid sm:grid-cols-3 gap-4 !list-none pl-0">
        {steps.map(({ n, t, d }) => (
          <div key={n} className="rounded-2xl border border-stone-dark bg-white p-5 shadow-sm">
            <p className="font-mono-price text-sm font-semibold text-terracotta">{n}</p>
            <h3 className="font-display text-lg font-semibold text-ink mt-2">{t}</h3>
            <p className="!text-sm mt-1">{d}</p>
          </div>
        ))}
      </div>

      <h2>Our promise</h2>
      <ul>
        <li>Only genuine, verified products and offers — every listing is reviewed before it goes live.</li>
        <li>Honest pricing — the price, MRP and discount you see are the ones we found on the retailer&apos;s site.</li>
        <li>Real photos — every product image is the actual product photo from the source site.</li>
        <li>Curated for Indian women&apos;s needs — beauty, fashion, jewellery, home and baby care.</li>
      </ul>

      <h2>Affiliate links</h2>
      <p>
        NuventoShop is an affiliate website. When you buy through our links, we may earn a small
        commission — at no extra cost to you. That commission is what keeps the site running.
        Our picks are never influenced by it; a product only gets listed when the deal itself is good.
        Read the full <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>.
      </p>

      <p className="pt-2">
        Thank you for shopping with us — and if a deal ever looks wrong, tell us through the{' '}
        <Link href="/contact">contact page</Link> and we&apos;ll fix it.
      </p>
    </StaticPage>
  );
}
