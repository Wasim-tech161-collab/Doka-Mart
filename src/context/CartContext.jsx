import React, { createContext, useContext, useState, useMemo } from 'react';
import { initialProducts } from "../data/product";

const CartContext = createContext();

export const CartProvider = (props) => {
  const [cart, setCart] = useState([]);
  const products = initialProducts;

  // Add item into the cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Remove or decrease item quantity
  const removeFromCart = (productId, forceRemoveAll = false) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId);
      if (!existingItem) return prevCart;

      if (forceRemoveAll || existingItem.quantity === 1) {
        return prevCart.filter((item) => item.id !== productId);
      }

      return prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  // NEW: Clear the entire cart
  const clearCart = () => setCart([]);

  // NEW: Calculate total items (using useMemo for performance)
  const cartCount = useMemo(() => 
    cart.reduce((total, item) => total + item.quantity, 0), 
    [cart]
  );

  // NEW: Calculate total price
  const cartTotal = useMemo(() => 
    cart.reduce((total, item) => total + item.price * item.quantity, 0), 
    [cart]
  );

  return (
    <CartContext.Provider 
      value={{ 
        products, 
        cart, 
        addToCart, 
        removeFromCart, 
        clearCart, 
        cartTotal, 
        cartCount 
      }}
    >
      {props.children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);