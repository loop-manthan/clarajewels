import SiteHeader from '../components/SiteHeader';

const dadPhoto = new URL('../../assets/dad.jpg', import.meta.url).href;

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ivory text-ink">
      <SiteHeader currentPath="/about" />

      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 lg:pb-32 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block rounded-full bg-ivory px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-ink shadow-sm ring-1 ring-blush-100 mb-6">
              Our Story
            </span>
            <h1 className="text-4xl font-serif font-semibold tracking-tight text-ink sm:text-6xl mb-6">
              About Us
            </h1>
            <p className="text-xl text-charcoal leading-relaxed font-serif italic text-ink/80">
              "For over three decades, we've been creating imitation jewellery that businesses are proud to stock and customers are proud to wear."
            </p>
          </div>

          <div className="grid gap-12 lg:gap-20 lg:grid-cols-[1.1fr_0.9fr] items-center">
            
            <div className="space-y-8 text-base md:text-lg text-charcoal leading-relaxed">
              <p className="px-4">
                Our journey began in 1996 with <strong className="text-ink font-semibold">Jeet Imitation</strong>, founded by <strong className="text-ink font-semibold">Hirji Chheda</strong>. Over the years, <strong className="text-ink font-semibold">Jatin Hirji Chheda</strong> built the business into a trusted name, working with retailers, wholesalers, and customers across the industry. From 1996 to 2016, we had the privilege of serving countless businesses and individuals, earning their trust through consistency, reliability, and products that spoke for themselves.
              </p>

              <div className="rounded-3xl bg-ivory p-8 sm:p-10 shadow-soft ring-1 ring-blush-100 relative">
                <div className="absolute -left-1 top-10 h-16 w-2 rounded-r-lg bg-ink" />
                <p>
                  After taking a different business direction for a few years, we returned in 2025 with a new identity: <strong className="text-ink font-semibold">Clara Jewels</strong>. We see it as our second innings. The name is new, but the experience behind it is not.
                </p>
              </div>

              <p className="px-4">
                Today, we work with retailers, resellers, and businesses looking for designs that stand out, quality they can rely on, and a manufacturing partner that understands what sells. Alongside our wholesale business, we've also made Clara Jewels available directly to customers through our online store for the first time.
              </p>
              
              <div className="rounded-3xl bg-blush-50 p-8 sm:p-10">
                <p className="font-serif text-lg md:text-xl text-ink leading-relaxed">
                  Three decades in this industry have taught us that trends change, but good products and good relationships never go out of style. That's what we've built our name on, and that's what Clara Jewels continues to deliver.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[2.5rem] bg-ivory p-4 shadow-soft ring-1 ring-blush-100">
                <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush-50 relative group">
                  <img src={dadPhoto} alt="Jatin Hirji Chheda" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 text-white drop-shadow-md">
                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-white/90">Founder</p>
                    <p className="text-xl font-serif font-medium mt-1">Jatin Hirji Chheda</p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
      
      <footer className="bg-ink text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Clara Jewels</h2>
          <p className="text-white/60 text-sm">© {new Date().getFullYear()} Clara Jewels. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}