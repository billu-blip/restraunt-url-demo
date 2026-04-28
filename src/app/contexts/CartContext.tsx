import { createContext, useContext, useState, ReactNode } from 'react';

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  prices: number[];
  priceLabels?: string[];
  description?: string;
  image: string;
}

export interface CartItem extends MenuItem {
  selectedPriceIndex: number;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, priceIndex: number) => void;
  removeFromCart: (id: string, priceIndex: number) => void;
  updateQuantity: (id: string, priceIndex: number, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: MenuItem, priceIndex: number) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (cartItem) => cartItem.id === item.id && cartItem.selectedPriceIndex === priceIndex
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }

      return [...prev, { ...item, selectedPriceIndex: priceIndex, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string, priceIndex: number) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.selectedPriceIndex === priceIndex)));
  };

  const updateQuantity = (id: string, priceIndex: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id, priceIndex);
      return;
    }

    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.selectedPriceIndex === priceIndex ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const getTotalPrice = () =>
    cart.reduce((sum, item) => sum + item.prices[item.selectedPriceIndex] * item.quantity, 0);

  const getTotalItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getTotalPrice, getTotalItems }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
