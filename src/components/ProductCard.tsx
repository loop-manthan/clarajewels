import type { Product } from '../types';
import { PrimaryButton } from './Button';

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
  onView: (product: Product) => void;
  active?: boolean;
};

export default function ProductCard({ product, onAdd, onView, active }: Props) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl bg-white shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${active ? 'ring-2 ring-gold-400' : 'ring-1 ring-blush-100'}`}
    >
      <button className="block w-full text-left" onClick={() => onView(product)} type="button">
        <div className="aspect-[4/5] overflow-hidden bg-blush-50">
          <img 
            src={product.image} 
            alt={product.name} 
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold-600 font-medium">{product.category}</p>
              <h3 className="mt-2 text-base font-serif font-medium text-ink line-clamp-1">{product.name}</h3>
            </div>
            <p className="text-sm font-semibold text-ink whitespace-nowrap">Rs. {product.price.toLocaleString()}</p>
          </div>
          <p className="mt-2 text-sm text-charcoal/70 line-clamp-2">{product.description}</p>
        </div>
      </button>
      <div className="px-5 pb-5 pt-2">
        <PrimaryButton className="w-full" onClick={() => onAdd(product)}>
          Add to Cart
        </PrimaryButton>
      </div>
    </article>
  );
}