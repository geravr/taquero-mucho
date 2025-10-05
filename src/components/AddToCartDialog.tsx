"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Minus, Plus } from "lucide-react";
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
        action: (
          <Button 
            variant="link" 
            onClick={() => { 
              setOpenCart(true); 
              toast.dismiss(); 
            }}
            className="h-auto p-0 text-sm font-medium text-orange-600 hover:text-orange-700"
          >
            Ver carrito
          </Button>
        ),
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
          variant={buttonText ? "default" : "outline"}
          className={`${
            buttonText 
              ? "bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-full px-6 py-2 text-sm min-w-[70px] flex-shrink-0" 
              : "border-orange-300 text-orange-600 hover:bg-orange-50"
          } transition-colors duration-200`}
        >
          {triggerText}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md p-0 bg-white rounded-2xl shadow-2xl border border-orange-100">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <span className="text-orange-600 text-xl">🌮</span>
            </div>
            Agregar al carrito
          </DialogTitle>
          <DialogDescription className="text-gray-600 font-medium">
            {name} - <span className="text-orange-600 font-bold">${price}</span>
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Quantity Section */}
          <div className="space-y-3">
            <Label htmlFor="quantity" className="text-sm font-semibold text-gray-700">
              Cantidad
            </Label>
            <div className="flex items-center justify-center gap-3 bg-gray-50 rounded-lg p-3">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="h-10 w-10 rounded-lg hover:bg-orange-100 transition-colors p-0"
              >
                <Minus className="h-4 w-4 text-gray-600" />
              </Button>
              <div className="min-w-[60px] text-center">
                <span className="text-xl font-bold text-gray-900">{quantity}</span>
                <p className="text-xs text-gray-500 mt-1">Total: ${(price * quantity).toFixed(2)}</p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setQuantity(quantity + 1)}
                className="h-10 w-10 rounded-lg hover:bg-orange-100 transition-colors p-0"
              >
                <Plus className="h-4 w-4 text-gray-600" />
              </Button>
            </div>
          </div>

          {/* Comments Section */}
          <div className="space-y-2">
            <Label htmlFor="comments" className="text-sm font-semibold text-gray-700 flex items-center gap-1">
              Comentarios (opcional)
              <span className="text-xs text-gray-500">(Ej: Sin cebolla, extra salsa)</span>
            </Label>
            <Textarea
              id="comments"
              placeholder="Agrega instrucciones especiales para tu pedido..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="min-h-[100px] resize-none rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-colors"
              rows={3}
            />
          </div>

          <DialogFooter className="pt-4 border-t border-gray-100">
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold py-3 rounded-lg shadow-md transition-all duration-200 transform hover:scale-[1.02]"
            >
              Agregar {quantity} x {name} al carrito
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}