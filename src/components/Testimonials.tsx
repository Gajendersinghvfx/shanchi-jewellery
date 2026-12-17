import { Quote, Star } from 'lucide-react';
import Reveal from './Reveal';

const testimonials = [
  {
    name: 'Ananya Deshpande',
    city: 'Mumbai',
    text: 'My bridal set left everyone speechless. Three months later, it still takes my breath away — the weight, the finish, the feeling that it was made only for me.',
    rating: 5,
  },
  {
    name: 'Riya & Arjun Malhotra',
    city: 'Delhi',
    text: 'We redesigned my grandmother\u2019s bangles into a necklace for our wedding. Shanchi treated her jewellery like their own heritage. We will never shop anywhere else.',
    rating: 5,
  },
  {
    name: 'Lakshmi Iyer',
    city: 'Chennai',
    text: 'From the first consultation to the final polish, everything felt personal. This is what buying jewellery felt like when I was a child — only grander.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ivory-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">Words From Our Families</p>
          <h2 className="section-title mt-3">Cherished by Our Clients</h2>
          <span className="gold-line mt-5" />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <figure className="flex h-full flex-col border border-beige-200 bg-ivory-100 p-8 transition-shadow duration-300 hover:shadow-[0_16px_40px_-16px_rgba(122,84,39,0.25)]">
                <Quote className="h-7 w-7 text-champagne-400" strokeWidth={1.2} />
                <blockquote className="mt-5 flex-1 font-serif text-lg leading-relaxed text-softblack/90">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-7 border-t border-beige-200 pt-5">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-champagne-500 text-champagne-500" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm font-medium tracking-wide text-softblack">{t.name}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-luxe text-champagne-700">{t.city}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
