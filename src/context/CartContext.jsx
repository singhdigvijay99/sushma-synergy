import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // ADD TO CART
  const addToCart = (product, size = "M", qty = 1) => {
    const existing = cart.find(
      (item) =>
        item.id === product.id && item.size === size
    );

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, qty: item.qty + qty }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...product, size, qty }
      ]);
    }
  };

  // REMOVE ITEM
  const removeFromCart = (id, size) => {
    setCart(
      cart.filter(
        (item) =>
          !(item.id === id && item.size === size)
      )
    );
  };

  // TOTAL PRICE
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // 🔥 TOTAL ITEMS COUNT (IMPORTANT)
  const cartCount = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        total,
        cartCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// HOOK
export const useCart = () => useContext(CartContext);