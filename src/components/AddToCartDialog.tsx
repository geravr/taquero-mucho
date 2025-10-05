"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, Minus, ShoppingCart } from "lucide-react";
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
        action: <Button variant="link" onClick={() => {setOpenCart(true); toast.dismiss()}}>Ver carrito</Button>,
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
          className={`bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-full px-6 py-2 text-sm min-w-[70px] flex items-center gap-2 shadow-md transition-all duration-200 hover:shadow-lg ${
            buttonText === 'Agregar' ? 'w-auto' : ''
          }`}
        >
          {triggerText === 'Agregar' ? (
            <>
              <ShoppingCart className="h-4 w-4" />
              Agregar
            </>
          ) : (
            triggerText
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md p-0 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="p-6 pb-4 border-b border-orange-100">
          <DialogTitle className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <ShoppingCart className="h-6 w-6 text-orange-600" />
            Agregar al carrito
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Selecciona la cantidad y agrega notas especiales para tu {name.toLowerCase()}.
          </DialogDescription>
        </DialogHeader>
        
        <div className="p-6 space-y-6">
          {/* Dish Info Card */}
          <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
            <h3 className="font-semibold text-gray-800 text-lg mb-1">{name}</h3>
            <p className="text-2xl font-bold text-orange-600">${price}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Quantity Section */}
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-sm font-medium text-gray-700">
                Cantidad
              </Label>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="h-10 w-10 rounded-full border-orange-300 hover:border-orange-400 p-0 flex items-center justify-center"
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4 text-gray-600" />
                </Button>
                <div className="flex-1 text-center">
                  <span className="text-xl font-bold text-gray-800 bg-white px-4 py-2 rounded-md border border-gray-200 min-w-[60px]">
                    {quantity}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">Total: ${(price * quantity).toFixed(2)}</p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  className="h-10 w-10 rounded-full border-orange-300 hover:border-orange-400 p-0 flex items-center justify-center"
                >
                  <Plus className="h-4 w-4 text-gray-600" />
                </Button>
              </div>
            </div>

            {/* Comments Section */}
            <div className="space-y-2">
              <Label htmlFor="comments" className="text-sm font-medium text-gray-700 flex items-center gap-1">
                Notas especiales (opcional)
              </Label>
              <Textarea
                id="comments"
                placeholder="Ej: Sin cebolla, extra salsa, bien cocido..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="w-full h-24 resize-none rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 text-sm placeholder-gray-500"
                maxLength={200}
              />
              <p className="text-xs text-gray-500 text-right">
                {comments.length}/200 caracteres
              </p>
            </div>
          </form>
        </div>

        <DialogFooter className="p-6 pt-0 border-t border-orange-100 bg-gray-50">
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => setOpen(false)}
            className="w-full sm:w-auto px-6"
          >
            Cancelar
          </Button>
          <Button 
            type="submit" 
            onClick={handleSubmit}
            className="w-full sm:w-auto px-8 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold shadow-lg transition-all duration-200"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Agregar {quantity > 1 ? `${quantity} x ` : ''}${name}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}