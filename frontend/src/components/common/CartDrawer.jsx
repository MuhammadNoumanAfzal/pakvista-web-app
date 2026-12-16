import { useState } from "react";
import { X, ShoppingBag, Trash2, ArrowRight, Calendar, MapPin } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function CartDrawer() {
  const { items, cartOpen, setCartOpen, updateGuests, removeFromCart, clearCart, totalAmount } =
    useCart();
  const { showToast } = useToast();

  const [checkingOut, setCheckingOut] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
  });

  if (!cartOpen) return null;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    try {
      await Promise.all(
        items.map((item) =>
          fetch(`${API_BASE}/bookings`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fullName: form.fullName,
              email: form.email,
              phone: form.phone,
              travelDate: form.travelDate,
              packageId: item.id,
              packageName: item.title,
              guests: item.guests,
              pricePerPerson: item.price,
              amount: item.price * item.guests,
            }),
          })
        )
      );
      clearCart();
      setCheckingOut(false);
      setCartOpen(false);
      setForm({ fullName: "", email: "", phone: "", travelDate: "" });
      showToast({
        title: "Booking Confirmed!",
        message: "All tours in your cart have been submitted to PakVista.",
        type: "success",
      });
    } catch {
      showToast({
        title: "Checkout Failed",
        message: "Could not submit your booking. Please try again.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      <div
        onClick={() => setCartOpen(false)}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-md bg-white dark:bg-[#050E26] h-full shadow-2xl flex flex-col border-l border-slate-200 dark:border-blue-900/60">
        <div className="p-5 border-b border-slate-200 dark:border-blue-900/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-none">
                Trip Cart
              </h2>
              <p className="text-xs text-slate-500 dark:text-blue-200 mt-0.5">
                {items.length} {items.length === 1 ? "tour" : "tours"} selected
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-slate-300 dark:text-blue-900" />
              <p className="font-display font-bold text-slate-900 dark:text-white">
                Your trip cart is empty
              </p>
              <p className="text-xs text-slate-500 dark:text-blue-200 max-w-xs">
                Browse our curated Northern Pakistan packages and add your favorite tours here.
              </p>
            </div>
          ) : checkingOut ? (
            <form id="cart-checkout-form" onSubmit={handleCheckout} className="space-y-4">
              <h3 className="font-display font-bold text-slate-900 dark:text-white">
                Traveler Details
              </h3>
              <input
                type="text"
                required
                placeholder="Full Name"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0A1938] border border-slate-200 dark:border-blue-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0A1938] border border-slate-200 dark:border-blue-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
              <input
                type="tel"
                required
                placeholder="Phone / WhatsApp (+92...)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0A1938] border border-slate-200 dark:border-blue-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-blue-200 mb-1">
                  Preferred Departure Date
                </label>
                <input
                  type="date"
                  required
                  value={form.travelDate}
                  onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0A1938] border border-slate-200 dark:border-blue-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <button
                type="button"
                onClick={() => setCheckingOut(false)}
                className="text-xs font-semibold text-blue-600 dark:text-sky-400 hover:underline cursor-pointer"
              >
                ← Back to Cart Items
              </button>
            </form>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0A1938] border border-slate-200/80 dark:border-blue-900/60 flex gap-3.5"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                      {item.title}
                    </h4>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-rose-500 hover:text-rose-600 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-blue-200 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-blue-500" />
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-blue-500" />
                      {item.duration}
                    </span>
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <div className="inline-flex items-center gap-2 bg-white dark:bg-[#050E26] rounded-lg border border-slate-200 dark:border-blue-900 px-2 py-0.5 text-xs">
                      <button
                        type="button"
                        onClick={() => updateGuests(item.id, item.guests - 1)}
                        className="font-bold px-1 text-slate-700 dark:text-white cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {item.guests} Guests
                      </span>
                      <button
                        type="button"
                        onClick={() => updateGuests(item.id, item.guests + 1)}
                        className="font-bold px-1 text-slate-700 dark:text-white cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs font-extrabold text-blue-600 dark:text-sky-400">
                      PKR {(item.price * item.guests).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200 dark:border-blue-900/60 space-y-3 bg-slate-50/70 dark:bg-[#081636]">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-600 dark:text-blue-200">Total Amount</span>
              <span className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
                PKR {totalAmount.toLocaleString()}
              </span>
            </div>

            {checkingOut ? (
              <button
                type="submit"
                form="cart-checkout-form"
                disabled={submitting}
                className="btn-primary w-full !py-3.5"
              >
                <span>{submitting ? "Confirming..." : "Confirm & Book All Tours"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCheckingOut(true)}
                className="btn-primary w-full !py-3.5"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;
