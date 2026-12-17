import { Heart, Star } from 'lucide-react';
import Reveal from './Reveal';

export type Product = {
  name: string;
  price: string;
  oldPrice?: string;
  img: string;
  tag?: string;
  rating: number;
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <a href="#bestsellers" className="group block">
      <div className="relative aspect-square overflow-hidden bg-beige-100">
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.tag && (
          <span className="absolute left-4 top-4 bg-burgundy-700 px-3 py-1 text-[10px] uppercase tracking-luxe text-ivory-50">
            {product.tag}
          </span>
        )}
        <button
          aria-label="Add to wishlist"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory-100/90 text-softblack opacity-0 shadow-sm transition-all duration-300 hover:bg-champagne-200 group-hover:opacity-100"
        >
          <Heart className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-softblack/90 py-3 text-center text-[11px] uppercase tracking-luxe text-champagne-200 transition-transform duration-300 group-hover:translate-y-0">
          View Details
        </div>
      </div>
      <div className="pt-4 text-center">
        <div className="flex items-center justify-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${i < Math.round(product.rating) ? 'fill-champagne-500 text-champagne-500' : 'text-beige-300'}`}
              strokeWidth={1.5}
            />
          ))}
        </div>
        <h3 className="mt-2 font-serif text-lg font-medium text-softblack">{product.name}</h3>
        <p className="mt-1 text-sm text-champagne-700">
          {product.price}
          {product.oldPrice && (
            <span className="ml-2 text-softblack/40 line-through">{product.oldPrice}</span>
          )}
        </p>
      </div>
    </a>
  );
}

const bestsellers: Product[] = [
  {
    name: 'Rajkumari Polki Necklace',
    price: '₹4,85,000',
    img: 'https://images.pexels.com/photos/14216749/pexels-photo-14216749.png?auto=compress&cs=tinysrgb&w=700',
    tag: 'Bestseller',
    rating: 5,
  },
  {
    name: 'Noor Chandbali Earrings',
    price: '₹92,500',
    oldPrice: '₹1,10,000',
    img: 'https://images.pexels.com/photos/20943478/pexels-photo-20943478.jpeg?auto=compress&cs=tinysrgb&w=700',
    rating: 5,
  },
  {
    name: 'Meera Solitaire Ring',
    price: '₹3,24,000',
    img: 'https://images.pexels.com/photos/8306529/pexels-photo-8306529.jpeg?auto=compress&cs=tinysrgb&w=700',
    tag: 'Iconic',
    rating: 4,
  },
  {
    name: 'Kundan Heritage Set',
    price: '₹6,10,000',
    img: 'https://images.pexels.com/photos/29502969/pexels-photo-29502969.jpeg?auto=compress&cs=tinysrgb&w=700',
    rating: 5,
  },
];

export default function Bestsellers() {
  return (
    <section id="bestsellers" className="bg-ivory-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">Loved Across Generations</p>
          <h2 className="section-title mt-3">Bestselling Jewellery</h2>
          <span className="gold-line mt-5" />
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {bestsellers.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <a href="#collections" className="btn-dark">
            View All Jewellery
          </a>
        </Reveal>
      </div>
    </section>
  );
}
