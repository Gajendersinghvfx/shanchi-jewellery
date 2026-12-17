import { ProductCard, type Product } from './Bestsellers';
import Reveal from './Reveal';

const newArrivals: Product[] = [
  {
    name: 'Aurelia Diamond Studs',
    price: '₹1,42,000',
    img: 'https://images.pexels.com/photos/10475792/pexels-photo-10475792.jpeg?auto=compress&cs=tinysrgb&w=700',
    tag: 'New',
    rating: 5,
  },
  {
    name: 'Saat Phere Gold Bangles',
    price: '₹2,88,000',
    img: 'https://images.pexels.com/photos/20429577/pexels-photo-20429577.jpeg?auto=compress&cs=tinysrgb&w=700',
    tag: 'New',
    rating: 5,
  },
  {
    name: 'Moti Cascade Necklace',
    price: '₹1,15,000',
    img: 'https://images.pexels.com/photos/36854157/pexels-photo-36854157.jpeg?auto=compress&cs=tinysrgb&w=700',
    tag: 'New',
    rating: 4,
  },
  {
    name: 'Zara Rose Bracelet',
    price: '₹68,400',
    img: 'https://images.pexels.com/photos/6716441/pexels-photo-6716441.jpeg?auto=compress&cs=tinysrgb&w=700',
    tag: 'New',
    rating: 5,
  },
];

export default function NewArrivals() {
  return (
    <section id="new-arrivals" className="bg-ivory-100 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div>
            <p className="eyebrow">Fresh from the Atelier</p>
            <h2 className="section-title mt-3">New Arrivals</h2>
          </div>
          <a
            href="#collections"
            className="text-[12px] uppercase tracking-luxe text-champagne-700 transition-colors hover:text-softblack"
          >
            View all new pieces →
          </a>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {newArrivals.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
