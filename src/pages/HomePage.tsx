import SiteHeader from '../components/SiteHeader';
import { products } from '../data/products';
import { NavLink } from 'react-router-dom';

export default function HomePage() {
  const featured = products.filter((product) => product.featured).slice(0, 4);

  return (
    <main className="min-h-screen bg-ivory text-ink selection:bg-gold-200 selection:text-ink">
      <SiteHeader currentPath="/" />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 lg:pb-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <h1 className="text-5xl font-serif font-semibold tracking-tight text-ink sm:text-7xl lg:text-8xl mb-6 leading-[1.1]">
                Clara Jewels.
              </h1>
              <p className="text-lg text-charcoal leading-relaxed mb-10 max-w-lg">
                Modern, refined earrings. Clean presentation, premium details, and a shopping experience built entirely around you.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <NavLink to="/collection" className="inline-flex items-center justify-center rounded-full bg-ink px-8 py-4 text-sm font-medium uppercase tracking-widest text-white shadow-soft transition-all hover:-translate-y-1 hover:bg-charcoal hover:shadow-lg">
                  Shop Collection
                </NavLink>
                <NavLink to="/about" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-medium uppercase tracking-widest text-ink shadow-sm ring-1 ring-inset ring-blush-200 transition-all hover:-translate-y-1 hover:bg-blush-50 hover:ring-blush-300">
                  Our Story
                </NavLink>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 translate-y-8">
                  {featured.slice(0, 2).map((product, idx) => (
                    <div key={product.id} className={`rounded-3xl overflow-hidden shadow-soft transition-transform duration-700 hover:scale-[1.02] ${idx === 0 ? 'aspect-[4/5]' : 'aspect-square'}`}>
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="space-y-4">
                  {featured.slice(2, 4).map((product, idx) => (
                    <div key={product.id} className={`rounded-3xl overflow-hidden shadow-soft transition-transform duration-700 hover:scale-[1.02] ${idx === 1 ? 'aspect-[4/5]' : 'aspect-square'}`}>
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-ivory relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-serif font-semibold text-ink sm:text-4xl">Crafted for the Modern Collector</h2>
            <p className="mt-4 text-charcoal">We believe in quality over quantity, presenting a curated selection that speaks to timeless elegance.</p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ['Family Heritage', 'Personal service and relationships built over 30+ years in the industry.', '✨'],
              ['Curated Selection', 'A focused catalogue of earrings for a cleaner shopping experience.', '💎'],
              ['Refined Aesthetic', 'Warm minimalism using premium materials and subtle accents.', '🎨']
            ].map(([title, copy, icon]) => (
              <div key={title} className="rounded-3xl bg-white p-8 transition-transform duration-300 hover:-translate-y-2 shadow-soft ring-1 ring-blush-100">
                <span className="text-4xl mb-6 block">{icon}</span>
                <h3 className="text-xl font-serif font-medium text-ink mb-3">{title}</h3>
                <p className="text-charcoal leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer minimal */}
      <footer className="bg-ink text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Clara Jewels</h2>
          <p className="text-white/60 text-sm">© {new Date().getFullYear()} Clara Jewels. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}