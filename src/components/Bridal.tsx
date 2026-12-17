import Reveal from './Reveal';
import { ArrowRight } from 'lucide-react';

export default function Bridal() {
  return (
    <section id="bridal" className="relative overflow-hidden bg-softblack py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Image composition */}
        <Reveal>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/14555276/pexels-photo-14555276.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Bride in complete Shanchi bridal jewellery"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-1/2 overflow-hidden border-4 border-softblack shadow-2xl sm:block md:-right-8">
              <img
                src="https://images.pexels.com/photos/38961898/pexels-photo-38961898.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Close-up of bridal gold jewellery and henna"
                loading="lazy"
                className="aspect-square h-full w-full object-cover"
              />
            </div>
            <div className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-champagne-500/60" />
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={150}>
          <p className="eyebrow !text-champagne-300">The Shanchi Bridal Edit</p>
          <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-ivory-50 md:text-5xl">
            Exclusive Bridal
            <br />
            Collection
          </h2>
          <span className="gold-line mt-6" />
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ivory-200/85">
            Every bride carries a story. Ours are told in hand-set polki,
            temple-inspired gold and heirloom kundan — each piece designed over
            months and finished by a single master karigar, from the first
            sketch to the final polish.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              'Personal bridal styling consultations, in-store or at home',
              'Bespoke commissioning with heirloom gold redesign',
              'Complimentary lifetime cleaning, polishing & storage',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ivory-200/90">
                <span className="mt-1.5 h-1.5 w-1.5 flex-none rotate-45 bg-champagne-400" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#bestsellers" className="btn-solid-gold">
              Book an Appointment
            </a>
            <a
              href="#new-arrivals"
              className="inline-flex items-center gap-2 px-2 py-3.5 text-[12px] uppercase tracking-luxe text-champagne-200 transition-colors hover:text-champagne-400"
            >
              View the Edit <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
