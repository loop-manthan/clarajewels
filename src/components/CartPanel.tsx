import { useState } from 'react';
import type { CartItem } from '../types';
import { PrimaryButton, SecondaryButton } from './Button';

type Props = {
  items: CartItem[];
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onClear: () => void;
};

export default function CartPanel({ items, onIncrement, onDecrement, onClear }: Props) {
  const [loading, setLoading] = useState(false);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleCheckout = async () => {
    setLoading(true);
    const res = await loadRazorpayScript();
    if (!res) {
      alert('Razorpay SDK failed to load. Are you offline?');
      setLoading(false);
      return;
    }

    try {
      const orderResponse = await fetch('http://localhost:8000/api/v1/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: subtotal * 100, currency: 'INR' })
      });
      const order = await orderResponse.json();

      const options = {
        key: 'rzp_test_dummy_key_change_me', // Replace with Razorpay Key ID
        amount: order.amount,
        currency: order.currency,
        name: 'Clara Jewels',
        description: 'Earring Collection Purchase',
        order_id: order.id,
        handler: async function (response: any) {
          try {
            const verify = await fetch('http://localhost:8000/api/v1/payments/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              })
            });
            const result = await verify.json();
            if (result.status === 'success') {
              alert('Payment successful! Order placed.');
              onClear();
            } else {
              alert('Payment verification failed.');
            }
          } catch (e) {
            console.error(e);
            alert('Error verifying payment.');
          }
        },
        prefill: {
          name: 'Clara Customer',
          email: 'customer@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#1c1b1f'
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any){
        alert(response.error.description);
      });
      rzp.open();
    } catch (e) {
      console.error(e);
      alert('Could not initiate checkout.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-blush-100 sticky top-24">
      <div className="flex items-center justify-between gap-4 border-b border-blush-100 pb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink">Your Cart</p>
        <SecondaryButton onClick={onClear} disabled={items.length === 0} className="!py-2 !px-4 text-xs">
          Clear
        </SecondaryButton>
      </div>

      <div className="mt-6 space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl bg-blush-50 p-8 text-center">
            <span className="text-4xl mb-3">🛍️</span>
            <p className="text-sm text-charcoal">Your cart is feeling a little light.</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.product.id} className="flex gap-4 rounded-xl bg-white p-3 ring-1 ring-blush-100 shadow-sm transition-all hover:shadow-md">
              <div className="h-24 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-blush-50">
                <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between py-1">
                <div>
                  <h3 className="text-sm font-serif font-medium text-ink line-clamp-1">{item.product.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-gold-600">Rs. {item.product.price.toLocaleString()}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 rounded-full bg-blush-50 px-2 py-1">
                    <button className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-ink shadow-sm hover:bg-gold-50 hover:text-gold-700 transition-colors" onClick={() => onDecrement(item.product.id)} type="button">
                      -
                    </button>
                    <span className="min-w-[1rem] text-center text-xs font-semibold">{item.quantity}</span>
                    <button className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-ink shadow-sm hover:bg-gold-50 hover:text-gold-700 transition-colors" onClick={() => onIncrement(item.product.id)} type="button">
                      +
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-ink">Rs. {(item.product.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 border-t border-blush-100 pt-5">
        <div className="flex items-center justify-between text-sm text-charcoal mb-4">
          <span>Subtotal</span>
          <span className="text-lg font-serif font-semibold text-ink">Rs. {subtotal.toLocaleString()}</span>
        </div>
        <PrimaryButton className="w-full" disabled={items.length === 0 || loading} onClick={handleCheckout}>
          {loading ? 'Processing...' : 'Checkout Now'}
        </PrimaryButton>
        <p className="mt-4 text-center text-xs text-charcoal/60">Shipping and taxes calculated at checkout.</p>
      </div>
    </aside>
  );
}