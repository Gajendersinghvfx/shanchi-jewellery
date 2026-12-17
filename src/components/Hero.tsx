export default function Hero() {
  return (
    <section id="top" className="relative h-[92vh] min-h-[560px] overflow-hidden bg-softblack">
      {/* Backdrop image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/14555276/pexels-photo-14555276.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Indian bride adorned with elaborate gold jewellery"
          className="h-full w-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-softblack/85 via-softblack/45 to-softblack/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-softblack/70 via-transparent to-softblack/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="animate-fade-up eyebrow !text-champagne-300" style={{ animationDelay: '200ms' }}>
            The Bridal Atelier · 2026
          </p>
          <h1
            className="animate-fade-up mt-5 font-serif text-5xl leading-[1.08] font-medium text-ivory-50 sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '400ms' }}
          >
            Elegance That
            <br />
            <span className="text-gold-gradient">Lasts Forever.</span>
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-md text-[15px] leading-relaxed text-ivory-200/90"
            style={{ animationDelay: '600ms' }}
          >
            Handcrafted 22K gold and uncut diamond treasures, born from four
            generations of Indian artisanship — made for the moments you will
            never forget.
          </p>
          <div className="animate-fade-up mt-10 flex flex-wrap gap-4" style={{ animationDelay: '800ms' }}>
            <a href="#bestsellers" className="btn-solid-gold">
              Shop Now
            </a>
            <a href="#collections" className="btn-outline-gold">
              Explore Collections
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-12 w-7 items-start justify-center rounded-full border border-ivory-100/40 p-1.5">
          <span className="h-2.5 w-0.5 animate-bounce rounded-full bg-champagne-300" />
        </div>
      </div>
    </section>
  );
}
