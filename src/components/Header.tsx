import { useEffect, useState } from 'react';
import { Menu, X, Search, Heart, ShoppingBag, Phone } from 'lucide-react';

const navLinks = [
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'Collections', href: '#collections' },
  { label: 'Bridal', href: '#bridal' },
  { label: 'Bestsellers', href: '#bestsellers' },
  { label: 'Our Craft', href: '#craftsmanship' },
];

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" className="flex flex-col items-center leading-none select-none">
      <span
        className={`font-serif text-[1.65rem] md:text-3xl font-semibold tracking-[0.28em] ${
          dark ? 'text-softblack' : 'text-ivory-100'
        }`}
      >
        SHANCHI
      </span>
      <span
        className={`mt-1 text-[9px] uppercase tracking-[0.55em] md:text-[10px] ${
          dark ? 'text-champagne-700' : 'text-champagne-300'
        }`}
      >
        Jewellery
      </span>
    </a>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="fixed inset-x-0 top-0 z-50 bg-softblack text-ivory-100/90 text-[11px] tracking-luxe uppercase text-center py-2 px-4">
        Complimentary insured shipping across India &nbsp;•&nbsp; Lifetime polishing service
      </div>

      <header
        className={`fixed inset-x-0 top-[33px] z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory-100/95 backdrop-blur-md shadow-[0_1px_0_rgba(20,18,16,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              scrolled ? 'h-16' : 'h-20 md:h-24'
            }`}
          >
            {/* Left: mobile menu + desktop nav */}
            <div className="flex flex-1 items-center">
              <button
                className="lg:hidden p-2 -ml-2 text-ivory-100"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <nav
                className={`hidden lg:flex items-center gap-8 text-[12px] uppercase tracking-luxe font-medium ${
                  scrolled ? 'text-softblack' : 'text-ivory-100'
                }`}
              >
                {navLinks.slice(0, 3).map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="relative py-1 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-champagne-500 after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Center: logo */}
            <div className="flex-none">
              <Logo dark={scrolled} />
            </div>

            {/* Right: nav + icons */}
            <div className="flex flex-1 items-center justify-end gap-5">
              <nav
                className={`hidden lg:flex items-center gap-8 text-[12px] uppercase tracking-luxe font-medium ${
                  scrolled ? 'text-softblack' : 'text-ivory-100'
                }`}
              >
                {navLinks.slice(3).map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="relative py-1 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-champagne-500 after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
              <div
                className={`flex items-center gap-4 ${
                  scrolled ? 'text-softblack' : 'text-ivory-100'
                }`}
              >
                <button aria-label="Search" className="hidden sm:block hover:text-champagne-500 transition-colors">
                  <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </button>
                <button aria-label="Wishlist" className="hidden sm:block hover:text-champagne-500 transition-colors">
                  <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </button>
                <button aria-label="Shopping bag" className="hover:text-champagne-500 transition-colors">
                  <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-softblack/60" onClick={() => setMenuOpen(false)} />
        <div
          className={`absolute left-0 top-0 h-full w-[85%] max-w-sm bg-ivory-100 p-6 transition-transform duration-300 ${
            menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <Logo dark />
            <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="p-2">
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-beige-200 py-4 text-sm uppercase tracking-luxe text-softblack hover:text-champagne-600 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="tel:+919876543210"
            className="mt-8 inline-flex items-center gap-2 text-sm text-champagne-700"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} /> +91 98765 43210
          </a>
        </div>
      </div>
    </>
  );
}
