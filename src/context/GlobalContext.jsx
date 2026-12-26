import React, { createContext, useContext, useState } from "react";

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // ADD TO CART
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  // REMOVE
  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <GlobalContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </GlobalContext.Provider>
  );
};

// CUSTOM HOOK
export const useGlobal = () => useContext(GlobalContext);