import React, { useState } from 'react';
import { Package, User, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export const ProfileDrawer: React.FC = () => {
  const { isProfileOpen, closeProfile, profile, updateProfile, orders, wishlist, cartCount } =
    useStore();
  const [draft, setDraft] = useState(profile);

  if (!isProfileOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: draft.fullName.trim() || 'Guest Shopper',
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      city: draft.city.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Profile">
      <div
        className="absolute inset-0 bg-[#1C1917]/50 backdrop-blur-[2px] animate-fade-backdrop"
        onClick={closeProfile}
      />

      <aside className="relative z-10 w-full max-w-[420px] h-full bg-[#FBF9F5] border-l border-[#E4DAD0] flex flex-col shadow-2xl animate-slide-in-right">
        <div className="px-6 h-16 flex items-center justify-between border-b border-[#E4DAD0] bg-[#FFFFFF]">
          <div className="flex items-center gap-2.5">
            <User className="w-4 h-4 text-[#C5A059]" strokeWidth={1.7} />
            <h2 className="font-serif text-[22px] font-medium text-[#1C1917]">My Profile</h2>
          </div>
          <button
            type="button"
            onClick={closeProfile}
            aria-label="Close profile"
            className="w-9 h-9 flex items-center justify-center text-[#1C1917] hover:text-[#C5A059] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* Quick Snapshot */}
          <div className="grid grid-cols-3 border border-[#E4DAD0] bg-[#FFFFFF] divide-x divide-[#EAE2D8] text-center">
            <div className="py-4">
              <p className="font-serif text-2xl text-[#1C1917] tabular-nums">{cartCount}</p>
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#645A52]">In Bag</p>
            </div>
            <div className="py-4">
              <p className="font-serif text-2xl text-[#1C1917] tabular-nums">{wishlist.length}</p>
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#645A52]">Saved</p>
            </div>
            <div className="py-4">
              <p className="font-serif text-2xl text-[#1C1917] tabular-nums">{orders.length}</p>
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#645A52]">Orders</p>
            </div>
          </div>

          {/* Local Preferences Form */}
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-[#645A52]">
              Shopper Details (Saved Locally)
            </h3>

            <div>
              <label className="block text-xs text-[#5C544E] mb-1">Full Name</label>
              <input
                type="text"
                value={draft.fullName}
                onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-sm focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#5C544E] mb-1">Email Address</label>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-sm focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#5C544E] mb-1">Phone</label>
                <input
                  type="tel"
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  placeholder="+91 98000 00000"
                  className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#5C544E] mb-1">City</label>
                <input
                  type="text"
                  value={draft.city}
                  onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                  className="w-full h-11 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-11 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#312B27] transition-colors cursor-pointer"
            >
              Save Details
            </button>
          </form>

          {/* Past Demo Orders */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-[#645A52] mb-3">
              Recent Orders
            </h3>
            {orders.length === 0 ? (
              <div className="p-5 bg-[#FFFFFF] border border-[#E4DAD0] text-center">
                <Package className="w-6 h-6 text-[#C5A059]/70 mx-auto mb-2" strokeWidth={1.5} />
                <p className="text-xs text-[#645A52]">No demo orders placed yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div key={order.orderId} className="p-4 bg-[#FFFFFF] border border-[#E4DAD0] text-xs">
                    <div className="flex items-center justify-between font-medium text-[#1C1917]">
                      <span>{order.orderId}</span>
                      <span className="tabular-nums">{formatINR(order.total)}</span>
                    </div>
                    <p className="mt-1 text-[#645A52]">
                      {order.createdAt} · {order.items.length} item(s) · {order.paymentMethod}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};
