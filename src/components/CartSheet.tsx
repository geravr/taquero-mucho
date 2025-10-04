"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ShoppingCart, Trash2, X } from "lucide-react";
import { useCart } from "@/store/useCart";
import { toast } from "sonner";

export function CartSheet() {
  const [open, setOpen] = useState(false);
  const { cart, updateQuantity, updateComments, removeItem, clearCart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleQuantityChange = (id: string, quantity: number) => {
    updateQuantity(id, quantity);
    if (quantity === 0) {
      toast.success("Item removido del carrito");
    }
  };

  const handleClearCart = () => {
    clearCart();
    toast.info("Carrito vaciado");
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative border-orange-300 text-orange-600 hover:bg-orange-50">
          <ShoppingCart className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[500px]">
        <SheetHeader>
          <SheetTitle>Tu Carrito ({cartCount} items)</SheetTitle>
          <SheetDescription>
            Revisa y actualiza tu pedido.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-4 py-4">
          {cart.length === 0 ? (
            <p className="text-center text-gray-500">Tu carrito está vacío.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-600">Precio: {item.price}</p>
                      {item.comments && <p className="text-sm text-gray-500 italic">Comentarios: {item.comments}</p>}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Label>Cantidad</Label>
                    <Input
                      type="number"
                      min="0"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                      className="w-20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Comentarios</Label>
                    <Textarea
                      value={item.comments}
                      onChange={(e) => updateComments(item.id, e.target.value)}
                      placeholder="Actualiza comentarios..."
                      className="w-full"
                    />
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                className="w-full"
                onClick={handleClearCart}
                disabled={cart.length === 0}
              >
                Vaciar Carrito
              </Button>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}