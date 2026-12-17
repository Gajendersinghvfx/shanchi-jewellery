import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Header';

const columns = [
  {
    heading: 'Collections',
    links: ['Necklaces', 'Earrings', 'Rings', 'Bangles & Bracelets', 'Mangalsutra', 'Pearls'],
  },
  {
    heading: 'The House',
    links: ['Our Craftsmanship', 'Bridal Appointments', 'Bespoke Commissions', 'Journal', 'Store Locator'],
  },
  {
    heading: 'Client Care',
    links: ['Shipping & Insurance', 'Lifetime Service', 'Returns & Exchange', 'Gold Rate Today', 'Contact Us'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-softblack text-ivory-200/80">
      {/* Newsletter */}
      <div className="border-b border-ivory-100/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 lg:flex-row lg:justify-between lg:px-8 lg:text-left">
          <div>
            <h3 className="font-serif text-2xl font-medium text-ivory-50 md:text-3xl">
              Join the Shanchi Circle
            </h3>
            <p className="mt-2 text-sm text-ivory-200/70">
              Private viewings, new collection previews and the gold rate — once a week, never more.
            </p>
          </div>
          <form
            className="flex w-full max-w-md"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="w-full border border-ivory-100/20 bg-transparent px-4 py-3.5 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-champagne-400 focus:outline-none"
            />
            <button type="submit" className="btn-solid-gold !px-6">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory-200/70">
            A premium Indian jewellery house uniting timeless craftsmanship with
            modern elegance. Elegance that lasts forever.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#top"
                aria-label="Social link"
                className="flex h-10 w-10 items-center justify-center border border-ivory-100/15 text-ivory-200/70 transition-all duration-300 hover:border-champagne-400 hover:text-champagne-300"
              >
                <Icon className="h-4 w-4" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.heading}>
            <h4 className="text-[11px] font-semibold uppercase tracking-widest2 text-champagne-300">
              {col.heading}
            </h4>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#top"
                    className="text-sm text-ivory-200/70 transition-colors hover:text-champagne-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Contact + bottom bar */}
      <div className="border-t border-ivory-100/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-xs text-ivory-200/60 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-champagne-400" strokeWidth={1.5} />
              Flagship: MG Road, Jaipur
            </span>
            <span className="inline-flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-champagne-400" strokeWidth={1.5} />
              +91 98765 43210
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-champagne-400" strokeWidth={1.5} />
              care@shanchijewellery.in
            </span>
          </div>
          <p>© {new Date().getFullYear()} Shanchi Jewellery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
