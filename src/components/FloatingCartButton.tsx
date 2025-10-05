"use client";

import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/store/useCart";

export function FloatingCartButton() {
  const { cart, setOpenCart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="md:hidden fixed bottom-8 right-8 z-50">
      <Button
        aria-label="Abrir carrito"
        onClick={() => setOpenCart(true)}
        className="relative rounded-full size-14 p-0 bg-orange-600 text-white hover:bg-orange-700 shadow-lg border border-orange-300"
      >
        <ShoppingCart className="h-6 w-6" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-white text-orange-700 text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </Button>
    </div>
  );
}