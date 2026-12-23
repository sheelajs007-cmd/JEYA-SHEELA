import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { FREE_SHIPPING_THRESHOLD, useStore } from '../context/StoreContext';
import type { OrderRecord } from '../types/store';
import { ImageWithFallback } from './ImageWithFallback';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    cart,
    cartCount,
    cartSubtotal,
    cartSavings,
    cartShipping,
    cartTotal,
    getProductById,
    updateCartQuantity,
    removeFromCart,
    placeDemoOrder,
    profile,
  } = useStore();

  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [form, setForm] = useState({
    customerName: profile.fullName === 'Guest Shopper' ? '' : profile.fullName,
    phone: profile.phone,
    address: '',
    city: profile.city || 'Mumbai',
    postalCode: '',
    paymentMethod: 'Cash on Delivery' as 'Cash on Delivery' | 'UPI (Demo)',
  });
  const [formError, setFormError] = useState('');

  if (!isCartOpen) return null;

  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleClose = () => {
    setStep('bag');
    setFormError('');
    closeCart();
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.phone.trim() || !form.address.trim() || !form.postalCode.trim()) {
      setFormError('Please fill in your name, phone, delivery address, and postal code.');
      return;
    }
    if (!/^\d{6}$/.test(form.postalCode.trim())) {
      setFormError('Please enter a valid 6-digit Indian postal code.');
      return;
    }
    setFormError('');
    const record = placeDemoOrder({
      customerName: form.customerName.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      postalCode: form.postalCode.trim(),
      paymentMethod: form.paymentMethod,
    });
    setLastOrder(record);
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div
        className="absolute inset-0 bg-[#1C1917]/50 backdrop-blur-[2px] animate-fade-backdrop"
        onClick={handleClose}
      />

      <aside className="relative z-10 w-full max-w-[440px] h-full bg-[#FBF9F5] border-l border-[#E4DAD0] flex flex-col shadow-2xl animate-slide-in-right">
        {/* Header */}
        <div className="px-6 h-16 flex items-center justify-between border-b border-[#E4DAD0] bg-[#FFFFFF]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#C5A059]" strokeWidth={1.7} />
            <h2 className="font-serif text-[22px] font-medium text-[#1C1917]">
              {step === 'bag'
                ? `Shopping Bag (${cartCount})`
                : step === 'checkout'
                  ? 'Demo Checkout'
                  : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 flex items-center justify-center text-[#1C1917] hover:text-[#C5A059] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Bag View */}
        {step === 'bag' && (
          <>
            {cart.length > 0 && (
              <div className="px-6 py-3 bg-[#F3EDE4] border-b border-[#E4DAD0]">
                <p className="text-xs text-[#4C4540] tabular-nums">
                  {remainingForFreeShip === 0
                    ? 'You unlocked complimentary express shipping.'
                    : `Add ${formatINR(remainingForFreeShip)} more for complimentary shipping.`}
                </p>
                <div className="mt-2 h-1 w-full bg-[#E0D5C7] overflow-hidden">
                  <div
                    className="h-full bg-[#C5A059] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-[#C5A059]/70 mb-4" strokeWidth={1.3} />
                  <p className="font-serif text-2xl text-[#1C1917] mb-2">Your bag is empty</p>
                  <p className="text-sm text-[#645A52] max-w-xs mb-6">
                    Explore our seasonal silhouettes and add your favourite pieces here.
                  </p>
                  <Link
                    to="/new-arrivals"
                    onClick={handleClose}
                    className="px-6 py-3 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#312B27] transition-colors"
                  >
                    Shop New Arrivals
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#EAE2D8]">
                  {cart.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <li key={item.key} className="py-4 flex gap-4">
                        <Link
                          to={`/product/${product.id}`}
                          onClick={handleClose}
                          className="w-20 h-26 shrink-0 bg-[#F3EDE4] overflow-hidden"
                        >
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            fallbackTitle={product.name}
                            className={`w-full h-full object-cover ${product.imageClassName || 'object-top'}`}
                          />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                to={`/product/${product.id}`}
                                onClick={handleClose}
                                className="text-sm font-medium text-[#1C1917] leading-snug hover:text-[#9E7B34] line-clamp-2"
                              >
                                {product.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.key)}
                                aria-label={`Remove ${product.name}`}
                                className="p-1 text-[#83786E] hover:text-[#1C1917] cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                              </button>
                            </div>
                            <p className="mt-1 text-xs text-[#645A52]">
                              Size {item.size} · {item.color}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center border border-[#DDD3C7] bg-[#FFFFFF]">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="w-8 h-8 flex items-center justify-center text-[#1C1917] hover:bg-[#F3EDE4] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.key, 1)}
                                aria-label="Increase quantity"
                                className="w-8 h-8 flex items-center justify-center text-[#1C1917] hover:bg-[#F3EDE4] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-[#1C1917] tabular-nums">
                              {formatINR(product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-[#FFFFFF] border-t border-[#E4DAD0] space-y-4">
                <div className="space-y-1.5 text-sm tabular-nums">
                  <div className="flex justify-between text-[#5C544E]">
                    <span>Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  {cartSavings > 0 && (
                    <div className="flex justify-between text-[#9E7B34]">
                      <span>You save</span>
                      <span>−{formatINR(cartSavings)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5C544E]">
                    <span>Shipping</span>
                    <span>{cartShipping === 0 ? 'Free' : formatINR(cartShipping)}</span>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-[#EAE2D8] text-base font-semibold text-[#1C1917]">
                    <span>Total</span>
                    <span>{formatINR(cartTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full h-12 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#312B27] transition-colors cursor-pointer"
                >
                  Proceed to Checkout (Demo)
                </button>
              </div>
            )}
          </>
        )}

        {/* Demo Checkout Step */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-y-auto">
            <div className="flex-1 px-6 py-5 space-y-4">
              <p className="text-xs text-[#645A52] bg-[#F3EDE4] p-3 leading-relaxed">
                Frontend demonstration only — no real payment is processed. Orders are saved in your browser&apos;s LocalStorage.
              </p>

              {formError && (
                <p className="text-xs text-[#9A2C2C] bg-[#FDF2F2] border border-[#F3D1D1] p-3">
                  {formError}
                </p>
              )}

              <div>
                <label className="block text-xs uppercase tracking-[0.06em] text-[#5C544E] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  placeholder="Ananya Sharma"
                  className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.06em] text-[#5C544E] mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98000 00000"
                  className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.06em] text-[#5C544E] mb-1.5">
                  Street Address
                </label>
                <textarea
                  rows={2}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Flat, building, street name"
                  className="w-full p-3 bg-[#FFFFFF] border border-[#DDD3C7] text-sm focus:outline-none focus:border-[#C5A059] resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-[0.06em] text-[#5C544E] mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.06em] text-[#5C544E] mb-1.5">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value.replace(/\D/g, '') })}
                    placeholder="400001"
                    className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-sm tabular-nums focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-[0.06em] text-[#5C544E] mb-2">
                  Payment Preference
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['Cash on Delivery', 'UPI (Demo)'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setForm({ ...form, paymentMethod: method })}
                      className={`h-11 px-3 text-xs font-medium border transition-colors cursor-pointer ${
                        form.paymentMethod === method
                          ? 'bg-[#1C1917] text-[#FFFFFF] border-[#1C1917]'
                          : 'bg-[#FFFFFF] text-[#1C1917] border-[#DDD3C7]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#FFFFFF] border-t border-[#E4DAD0] space-y-3">
              <div className="flex justify-between text-sm font-semibold text-[#1C1917] tabular-nums">
                <span>Payable Total</span>
                <span>{formatINR(cartTotal)}</span>
              </div>
              <button
                type="submit"
                className="w-full h-12 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#312B27] transition-colors cursor-pointer"
              >
                Place Demo Order
              </button>
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="w-full h-10 text-xs text-[#645A52] hover:text-[#1C1917] cursor-pointer"
              >
                ← Back to Bag
              </button>
            </div>
          </form>
        )}

        {/* Confirmation View */}
        {step === 'confirmed' && lastOrder && (
          <div className="flex-1 overflow-y-auto px-6 py-10 flex flex-col items-center text-center">
            <CheckCircle2 className="w-12 h-12 text-[#C5A059] mb-4" strokeWidth={1.4} />
            <h3 className="font-serif text-3xl text-[#1C1917]">
              Order {lastOrder.orderId} Confirmed
            </h3>
            <p className="mt-2 text-sm text-[#5C544E] max-w-xs">
              Thank you, {lastOrder.customerName}. Your demo order summary has been saved to your profile history.
            </p>

            <div className="w-full mt-6 p-4 bg-[#FFFFFF] border border-[#E4DAD0] text-left space-y-2 text-xs tabular-nums">
              <div className="flex justify-between">
                <span className="text-[#645A52]">Date</span>
                <span className="text-[#1C1917]">{lastOrder.createdAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#645A52]">Method</span>
                <span className="text-[#1C1917]">{lastOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#645A52]">Deliver to</span>
                <span className="text-[#1C1917]">{lastOrder.city} — {lastOrder.postalCode}</span>
              </div>
              <div className="pt-2 mt-2 border-t border-[#EAE2D8] flex justify-between font-semibold text-sm text-[#1C1917]">
                <span>Total</span>
                <span>{formatINR(lastOrder.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="mt-8 w-full h-12 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#312B27] transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
