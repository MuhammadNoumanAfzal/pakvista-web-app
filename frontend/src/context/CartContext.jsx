import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem("pakvista_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("pakvista_cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (pkg, guests = 2) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === pkg.id);
      if (existing) {
        return prev.map((i) =>
          i.id === pkg.id ? { ...i, guests: i.guests + guests } : i
        );
      }
      return [
        ...prev,
        {
          id: pkg.id,
          title: pkg.title,
          location: pkg.location,
          duration: pkg.duration,
          price: Number(pkg.price) || 0,
          image: pkg.image,
          guests,
        },
      ];
    });
    setCartOpen(true);
  };

  const updateGuests = (id, guests) => {
    const safe = Math.max(1, Math.min(20, guests));
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, guests: safe } : i)));
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.length;
  const totalAmount = items.reduce((sum, i) => sum + i.price * i.guests, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        cartOpen,
        setCartOpen,
        addToCart,
        updateGuests,
        removeFromCart,
        clearCart,
        totalItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
