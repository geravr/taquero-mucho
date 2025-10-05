"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/store/useCart";
import { toast } from "sonner";

interface AddToCartDialogProps {
  name: string;
  price: number;
  buttonText?: string;
}

export function AddToCartDialog({ name, price, buttonText }: AddToCartDialogProps) {
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [comments, setComments] = useState("");
  const { addItem, setOpenCart } = useCart();

  const triggerText = buttonText || `$${price}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity > 0) {
      addItem({ name, price, quantity, comments });
      toast.success(`${quantity} x ${name} agregado al carrito`, {
        action: <Button variant="link" onClick={() => {setOpenCart(true); toast.dismiss()}}>Ver pedido</Button>,
      });
      setQuantity(1);
      setComments("");
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="default" 
          className={`bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-full px-6 py-2 text-sm min-w-[70px] flex-shrink-0 shadow-md transition-all duration-200 hover:shadow-lg ${
            buttonText === 'Agregar' ? 'w-auto' : ''
          }`}
        >
          {triggerText}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md p-0 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="p-6 pb-4 border-b border-orange-100">
          <DialogTitle className="flex items-center gap-3 text-xl font-bold text-gray-800">
            <ShoppingBag className="h-6 w-6 text-orange-600" />
            Agregar al carrito
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-600 flex items-center gap-1">
            {name} - <span className="font-semibold text-orange-600">${price}</span>
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Quantity Selector */}
          <div className="space-y-2">
            <Label htmlFor="quantity" className="text-sm font-medium text-gray-700">
              Cantidad
            </Label>
            <div className="flex items-center justify-center gap-3 bg-gray-50 rounded-lg p-3 border border-gray-200">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="h-10 w-10 p-0 rounded-full hover:bg-orange-100 transition-colors"
              >
                <Minus className="h-4 w-4 text-gray-600" />
              </Button>
              <span className="text-lg font-bold text-gray-800 min-w-[2rem] text-center">
                {quantity}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setQuantity(quantity + 1)}
                className="h-10 w-10 p-0 rounded-full hover:bg-orange-100 transition-colors"
              >
                <Plus className="h-4 w-4 text-gray-600" />
              </Button>
              <span className="text-sm text-gray-500">
                Subtotal: ${(price * quantity).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Comments */}
          <div className="space-y-2">
            <Label htmlFor="comments" className="text-sm font-medium text-gray-700 flex items-center gap-1">
              Comentarios (opcional)
            </Label>
            <Textarea
              id="comments"
              placeholder="Ej: Sin cebolla, extra salsa, bien cocido..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="w-full min-h-[100px] resize-none border-2 border-gray-200 focus:border-orange-500 focus:ring-orange-500 rounded-lg p-3 text-sm"
              maxLength={200}
            />
            <p className="text-xs text-gray-500 text-right">
              {comments.length}/200 caracteres
            </p>
          </div>

          <DialogFooter className="pt-4 border-t border-orange-100">
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold py-3 rounded-lg shadow-md transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2"
              disabled={quantity === 0}
            >
              <ShoppingBag className="h-4 w-4" />
              Agregar {quantity} al carrito
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}