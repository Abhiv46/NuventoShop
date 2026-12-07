'use client';
import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Menu, X, ShoppingBag, ChevronDown, Heart } from 'lucide-react';
import { getVisibleCategories } from '@/lib/data';
import { getWishlist } from '@/lib/wishlist';

/* Only categories with products are shown anywhere in the header — an empty
   category (e.g. jewellery until its products land) never gets a nav link. */
const visibleCategories = getVisibleCategories();

export default function Header() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState('');
  const [catOpen, setCatOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const refresh = () => setSavedCount(getWishlist().length);
    refresh();
    window.addEventListener('nuvento-wishlist', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('nuvento-wishlist', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) { router.push(`/search?q=${encodeURIComponent(q.trim())}`); setMobileOpen(false); }
  }, [q, router]);

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-sm border-b border-stone">
      <div className="bg-ink text-ivory text-xs py-1.5 text-center tracking-wide">
        Best prices, verified links &nbsp;·&nbsp; Curated, not generated
      </div>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="flex-shrink-0 flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-terracotta text-ivory font-display font-semibold text-lg flex items-center justify-center">N</span>
            <div>
              <span className="font-display font-semibold text-xl text-ink">Nuvento<span className="text-terracotta">Shop</span></span>
              <div className="text-[10px] text-ink-soft tracking-wide -mt-0.5">Curated deals for women</div>
            </div>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
            <div className="flex w-full rounded-full overflow-hidden border border-stone-dark bg-white focus-within:border-terracotta transition-colors">
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Search beauty, fashion, home, health, bags, footwear, baby &amp; kids…"
                className="flex-1 px-4 py-2 text-sm outline-none bg-transparent" aria-label="Search" />
              <button type="submit" className="bg-ink hover:bg-terracotta px-5 text-ivory transition-colors">
                <Search size={18} />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/saved" className="relative hidden sm:flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-full hover:bg-jewel-light hover:text-jewel text-ink-soft transition-colors duration-200" aria-label={`Saved items (${savedCount})`}>
              <Heart size={16} className={savedCount > 0 ? 'text-terracotta fill-terracotta' : ''} /> Saved
              {savedCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-terracotta text-ivory text-[10px] font-bold flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </Link>
            <Link href="/products" className="btn-press hidden sm:flex items-center gap-1.5 text-sm font-medium bg-terracotta text-ivory px-4 py-2 rounded-full hover:bg-terracotta-dark transition-colors">
              <ShoppingBag size={16} /> Shop All
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg hover:bg-stone" aria-label="Toggle menu">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1 py-2 border-t border-stone overflow-x-auto">
          <div className="relative">
            <button onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}
              className="flex items-center gap-1 text-sm font-medium px-3 py-1.5 rounded-full hover:bg-jewel-light hover:text-jewel whitespace-nowrap transition-colors duration-200">
              All Categories <ChevronDown size={14} />
            </button>
            {catOpen && (
              <div onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}
                className="absolute top-full left-0 bg-white rounded-xl shadow-xl border border-stone p-3 min-w-[220px] z-50 origin-top-left"
                style={{ animation: 'fadeUp .2s cubic-bezier(.2,.8,.2,1)' }}>
                {visibleCategories.map((cat) => (
                  <Link key={cat.id} href={`/category/${cat.slug}`}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-jewel-light hover:text-jewel text-sm">
                    <span className="text-lg">{cat.emoji}</span><span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          {visibleCategories.slice(0, 6).map((cat) => (
            <Link key={cat.id} href={`/category/${cat.slug}`}
              className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full hover:bg-jewel-light hover:text-jewel whitespace-nowrap text-ink-soft transition-colors duration-200">
              <span>{cat.emoji}</span><span>{cat.name.split('&')[0].trim()}</span>
            </Link>
          ))}
        </nav>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-ivory border-t border-stone px-4 py-4 space-y-4 shadow-lg animate-fade-up">
          <form onSubmit={handleSearch} className="flex rounded-full overflow-hidden border border-stone-dark bg-white">
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..."
              className="flex-1 px-4 py-2 text-sm outline-none bg-transparent" />
            <button type="submit" className="bg-ink px-4 text-ivory"><Search size={16} /></button>
          </form>
          <div className="flex gap-2">
            <Link href="/saved" onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-jewel-light text-sm font-medium hover:bg-jewel hover:text-ivory transition-colors">
              <Heart size={15} className={savedCount > 0 ? 'text-terracotta fill-terracotta' : ''} /> Saved{savedCount > 0 ? ` (${savedCount})` : ''}
            </Link>
            <Link href="/products" onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-terracotta text-ivory text-sm font-medium hover:bg-terracotta-dark transition-colors">
              <ShoppingBag size={15} /> Shop All
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {visibleCategories.map((cat) => (
              <Link key={cat.id} href={`/category/${cat.slug}`} onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-jewel-light text-sm font-medium hover:bg-jewel hover:text-ivory transition-colors">
                <span>{cat.emoji}</span><span className="line-clamp-1">{cat.name.split('&')[0].trim()}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
