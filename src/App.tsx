import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Bestsellers from './components/Bestsellers';
import Bridal from './components/Bridal';
import NewArrivals from './components/NewArrivals';
import Craftsmanship from './components/Craftsmanship';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ivory-100">
      <Header />
      <main>
        <Hero />
        <Categories />
        <Bestsellers />
        <Bridal />
        <NewArrivals />
        <Craftsmanship />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
