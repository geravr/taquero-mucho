"use client";

import { create } from "zustand";

interface CartItem {
  id: string;
  name: string;
  price: string;
  quantity: number;
  comments: string;
}

interface CartState {
  cart: CartItem[];
  isCartOpen: boolean;
  addItem: (item: Omit<CartItem, "id">) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateComments: (id: string, comments: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
}

export const useCart = create<CartState>((set) => ({
  cart: [],
  isCartOpen: false,
  addItem: (newItem) =>
    set((state) => {
      const existingIndex = state.cart.findIndex((item) => item.name === newItem.name);
      if (existingIndex >= 0) {
        // Update existing item with new quantity and comments (override for simplicity)
        const updatedCart = [...state.cart];
        updatedCart[existingIndex] = {
          ...updatedCart[existingIndex],
          quantity: newItem.quantity,
          comments: newItem.comments,
        };
        return { cart: updatedCart };
      } else {
        // Add new item with generated ID
        const id = `${newItem.name}-${Date.now()}`;
        return { cart: [...state.cart, { ...newItem, id }] };
      }
    }),
  updateQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item
      ).filter((item) => item.quantity > 0), // Remove if quantity is 0
    })),
  updateComments: (id, comments) =>
    set((state) => ({
      cart: state.cart.map((item) => (item.id === id ? { ...item, comments } : item)),
    })),
  removeItem: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),
  clearCart: () => set({ cart: [] }),
  setCartOpen: (open: boolean) => set({ isCartOpen: open }),
}));