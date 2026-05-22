import React, { createContext, useState, useContext, ReactNode } from "react";
export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  rating?: number;
}
interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}
const CartContext = createContext<CartContextType | undefined>(undefined);
export const CartProvider: React.FC<{
  children: ReactNode;
}> = ({ children }) => {
  const cartItems: CartItem[] = [];
  const addToCart = (_item: CartItem) => {};
  const removeFromCart = (_id: string) => {};
  const clearCart = () => {};
  const cartCount = 0;
  const cartTotal = 0;
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
