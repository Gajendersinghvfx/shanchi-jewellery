import Reveal from './Reveal';

const categories = [
  {
    name: 'Necklaces',
    count: '128 designs',
    img: 'https://images.pexels.com/photos/14216749/pexels-photo-14216749.png?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Earrings',
    count: '96 designs',
    img: 'https://images.pexels.com/photos/20943478/pexels-photo-20943478.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Rings',
    count: '74 designs',
    img: 'https://images.pexels.com/photos/8306529/pexels-photo-8306529.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Bangles & Bracelets',
    count: '61 designs',
    img: 'https://images.pexels.com/photos/20429577/pexels-photo-20429577.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Pearls',
    count: '42 designs',
    img: 'https://images.pexels.com/photos/36854160/pexels-photo-36854160.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Mangalsutra',
    count: '35 designs',
    img: 'https://images.pexels.com/photos/38773212/pexels-photo-38773212.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function Categories() {
  return (
    <section id="collections" className="bg-ivory-100 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">Curated For You</p>
          <h2 className="section-title mt-3">Shop by Category</h2>
          <span className="gold-line mt-5" />
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 80}>
              <a href="#bestsellers" className="group relative block overflow-hidden">
                <div className="aspect-[4/5] overflow-hidden bg-beige-100">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-softblack/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                  <h3 className="font-serif text-xl font-medium text-ivory-50 md:text-2xl">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-luxe text-champagne-200">
                    {cat.count}
                  </p>
                  <span className="mt-3 inline-block text-[11px] uppercase tracking-luxe text-ivory-100 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Discover →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
