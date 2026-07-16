import { useMemo, useState } from 'react';
import CartPanel from '../components/CartPanel';
import ProductCard from '../components/ProductCard';
import SiteHeader from '../components/SiteHeader';
import { products } from '../data/products';
import type { CartItem, Product } from '../types';

const STORAGE_KEY = 'clara-jewels-cart';

const categories = ['All', 'Earrings'];

function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw) as Array<{ productId: string; quantity: number }>;
    return parsed
      .map((entry) => {
        const product = products.find((item) => item.id === entry.productId);
        if (!product) return null;
        return { product, quantity: entry.quantity };
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [cart, setCart] = useState<CartItem[]>(readStoredCart);

  const visibleProducts = useMemo(
    () => (selectedCategory === 'All' ? products : products.filter((product) => product.category === selectedCategory)),
    [selectedCategory]
  );

  const syncCart = (updater: (current: CartItem[]) => CartItem[]) => {
    setCart((current) => {
      const next = updater(current);
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(next.map((item) => ({ productId: item.product.id, quantity: item.quantity })))
      );
      return next;
    });
  };

  const addToCart = (product: Product) => {
    setSelectedProduct(product);
    syncCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) {
        return current.map((item) => (item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      }

      return [...current, { product, quantity: 1 }];
    });
  };

  const increment = (productId: string) => {
    syncCart((current) => current.map((item) => (item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item)));
  };

  const decrement = (productId: string) => {
    syncCart((current) =>
      current
        .map((item) => (item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => syncCart(() => []);

  return (
    <main className="min-h-screen bg-ivory text-ink">
      <SiteHeader currentPath="/collection" />
      
      <section className="relative bg-white border-b border-blush-100 overflow-hidden pt-12 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600 mb-3">Our Collection</p>
          <h1 className="text-4xl font-serif font-semibold tracking-tight text-ink sm:text-6xl mb-6">Earring Collection</h1>
          <p className="text-lg text-charcoal leading-relaxed">
            Every piece in the collection is an earring. The filters, selection, and cart are all built around our focused curation of elegant pieces.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium uppercase tracking-[0.15em] transition-all duration-300 ${
                selectedCategory === category 
                  ? 'bg-ink text-white shadow-soft' 
                  : 'bg-white text-charcoal ring-1 ring-inset ring-blush-200 hover:bg-blush-50 hover:text-ink'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] xl:grid-cols-[2fr_1fr]">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
                onView={setSelectedProduct}
                active={selectedProduct.id === product.id}
              />
            ))}
          </div>

          <div id="cart" className="relative">
            <CartPanel items={cart} onIncrement={increment} onDecrement={decrement} onClear={clearCart} />
          </div>
        </div>
      </section>
      
      <footer className="bg-ink text-white py-12 mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Clara Jewels</h2>
          <p className="text-white/60 text-sm">© {new Date().getFullYear()} Clara Jewels. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}