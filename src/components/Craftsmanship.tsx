import Reveal from './Reveal';

const values = [
  { title: '22K BIS-Hallmarked Gold', desc: 'Purity certified on every piece.' },
  { title: 'Hand-Set, Never Cast', desc: 'Traditional karigari in every detail.' },
  { title: 'Ethically Sourced Diamonds', desc: 'Conflict-free, fully traceable stones.' },
];

export default function Craftsmanship() {
  return (
    <section id="craftsmanship" className="bg-beige-100 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Copy */}
        <Reveal className="order-2 lg:order-1">
          <p className="eyebrow">Our Craftsmanship</p>
          <h2 className="section-title mt-3">
            Four Generations of
            <br />
            the Karigar's Hand
          </h2>
          <span className="gold-line mt-5" />
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-softblack/80">
            Shanchi began in a small Jaipur workshop in 1948, where our
            great-grandfather hand-cut each stone under lamplight. Today, the
            same families still craft every Shanchi piece — kundan set the way
            it has been set for centuries, meenakari enamelled in fires tended
            by hand, and gold drawn through the same ancient dies.
          </p>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-softblack/80">
            Machines make jewellery faster. Only hands make it forever.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border-t border-champagne-500/50 pt-4">
                <h3 className="text-[12px] font-semibold uppercase tracking-luxe text-softblack">
                  {v.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-softblack/70">{v.desc}</p>
              </div>
            ))}
          </div>

          <a href="#collections" className="btn-dark mt-10">
            Discover Our Story
          </a>
        </Reveal>

        {/* Image */}
        <Reveal delay={150} className="order-1 lg:order-2">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/41570273/pexels-photo-41570273.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Artisan crafting jewellery with traditional tools"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden w-2/5 overflow-hidden border-4 border-beige-100 shadow-xl sm:block md:-left-8">
              <img
                src="https://images.pexels.com/photos/1050321/pexels-photo-1050321.jpeg?auto=compress&cs=tinysrgb&w=500"
                alt="Master jeweller inspecting a diamond with a loupe"
                loading="lazy"
                className="aspect-square h-full w-full object-cover"
              />
            </div>
            <div className="absolute -right-3 -top-3 h-24 w-24 border-r border-t border-champagne-500/60" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
