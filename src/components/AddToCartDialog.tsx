"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Minus, Plus, ShoppingBag, MessageSquare, X } from "lucide-react";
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
      <DialogContent className="sm:max-w-lg p-0 max-h-[90vh] overflow-hidden bg-gradient-to-br from-orange-50 to-white border-2 border-orange-200 shadow-2xl">
        <div className="relative">
          {/* Header con diseño temático */}
          <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white p-6 rounded-t-lg">
            <DialogHeader className="text-center">
              <DialogTitle className="text-2xl font-bold flex items-center justify-center gap-3">
                <ShoppingBag className="h-8 w-8" />
                ¡Agrega a tu pedido!
              </DialogTitle>
              <DialogDescription className="text-orange-100 mt-2">
                {name} - <span className="font-semibold">${price}</span>
              </DialogDescription>
            </DialogHeader>
          </div>

          {/* Cuerpo del diálogo */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Selector de cantidad con diseño mejorado */}
            <div className="bg-white rounded-xl p-4 border-2 border-orange-100 shadow-sm">
              <Label className="text-sm font-semibold text-gray-700 mb-3 block flex items-center gap-2">
                <Plus className="h-4 w-4 text-orange-600" />
                Cantidad
              </Label>
              <div className="flex items-center justify-between">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="h-12 w-12 rounded-full border-orange-300 hover:bg-orange-50 hover:border-orange-500 transition-colors"
                  disabled={quantity <= 1}
                >
                  <Minus className="h-5 w-5 text-orange-600" />
                </Button>
                <div className="text-center">
                  <span className="text-3xl font-bold text-gray-800">{quantity}</span>
                  <p className="text-sm text-gray-500">unidades</p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  className="h-12 w-12 rounded-full border-orange-300 hover:bg-orange-50 hover:border-orange-500 transition-colors"
                >
                  <Plus className="h-5 w-5 text-orange-600" />
                </Button>
              </div>
              <div className="mt-3 text-center">
                <span className="text-lg font-semibold text-orange-600">
                  Subtotal: ${(price * quantity).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Comentarios con diseño mejorado */}
            <div className="bg-white rounded-xl p-4 border-2 border-orange-100 shadow-sm">
              <Label className="text-sm font-semibold text-gray-700 mb-3 block flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-orange-600" />
                Comentarios especiales (opcional)
              </Label>
              <Textarea
                placeholder="Ej: Sin cebolla, extra salsa, bien cocido..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="w-full min-h-[100px] resize-none border-2 border-gray-200 focus:border-orange-500 focus:ring-orange-500 rounded-lg p-3 text-sm bg-gray-50"
                maxLength={200}
              />
              <p className="text-xs text-gray-500 text-right mt-2">
                {comments.length}/200 caracteres
              </p>
            </div>

            {/* Footer con botones mejorados */}
            <DialogFooter className="flex gap-3 pt-4 border-t border-orange-100">
              <Button 
                type="button"
                variant="outline" 
                onClick={() => setOpen(false)}
                className="flex-1 border-orange-300 text-orange-600 hover:bg-orange-50 rounded-lg py-3"
              >
                <X className="h-4 w-4 mr-2" />
                Cancelar
              </Button>
              <Button 
                type="submit" 
                className="flex-1 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold py-3 rounded-lg shadow-md transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2"
                disabled={quantity === 0}
              >
                <ShoppingBag className="h-4 w-4" />
                Agregar al carrito
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}