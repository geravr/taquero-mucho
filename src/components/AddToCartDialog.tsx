"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Minus, Plus } from "lucide-react";
import { useCart } from "@/store/useCart";
import { toast } from "sonner";

interface AddToCartDialogProps {
  name: string;
  price: number;
  buttonText?: string;
}

export function AddToCartDialog({
  name,
  price,
  buttonText,
}: AddToCartDialogProps) {
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [comments, setComments] = useState("");
  const { addItem, setOpenCart } = useCart();
  const MAX_COMMENTS_LENGTH = 100;

  const triggerText = buttonText || `$${price}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity > 0) {
      addItem({ name, price, quantity, comments: comments.trim() });
      toast.success(`${quantity} x ${name} agregado al carrito`, {
        action: (
          <Button
            variant="link"
            onClick={() => {
              setOpenCart(true);
              toast.dismiss();
            }}
          >
            Ver pedido
          </Button>
        ),
      });
      setQuantity(1);
      setComments("");
      setOpen(false);
    }
  };

  const handleQuantityChange = (delta: number) => {
    const newQuantity = Math.max(1, quantity + delta);
    setQuantity(newQuantity);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="default"
          className={`bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-full px-6 py-2 text-sm min-w-[70px] flex-shrink-0 shadow-md transition-all duration-200 hover:shadow-lg ${
            buttonText === "Agregar" ? "w-auto" : ""
          }`}
        >
          {triggerText}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md p-0 max-h-[90vh] overflow-hidden">
        <div className="p-6 bg-gradient-to-b from-orange-50 to-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl font-bold text-gray-800 mb-1">
              {name}
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-800 border-green-200"
              >
                ${price}
              </Badge>
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-600">
              Selecciona la cantidad y agrega notas especiales para tu orden.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6 mt-4">
            {/* Quantity Selector */}
            <div className="space-y-2">
              <Label
                htmlFor="quantity"
                className="text-sm font-medium text-gray-700"
              >
                Cantidad
              </Label>
              <div className="flex items-center justify-center gap-4 bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(-1)}
                  className="h-10 w-10 p-0 rounded-full border-orange-300 hover:border-orange-400"
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-xl font-bold text-gray-900 min-w-[2rem] text-center">
                  {quantity}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(1)}
                  className="h-10 w-10 p-0 rounded-full border-orange-300 hover:border-orange-400"
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <Badge variant="outline" className="ml-auto">
                  Subtotal: ${(price * quantity).toFixed(2)}
                </Badge>
              </div>
            </div>

            {/* Comments */}
            <div className="space-y-2">
              <Label
                htmlFor="comments"
                className="text-sm font-medium text-gray-700 flex items-center gap-1"
              >
                Notas especiales (opcional)
                <span className="text-xs text-gray-500">
                  (ej: sin cebolla, extra salsa)
                </span>
              </Label>
              <Textarea
                id="comments"
                placeholder="Escribe cualquier comentario..."
                value={comments}
                onChange={(e) =>
                  setComments(e.target.value.slice(0, MAX_COMMENTS_LENGTH))
                }
                className="w-full h-24 resize-none rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-orange-500 text-sm"
                maxLength={MAX_COMMENTS_LENGTH}
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>
                  {comments.length}/{MAX_COMMENTS_LENGTH} caracteres
                </span>
                {comments.length > 0 && (
                  <span
                    className={`font-medium ${
                      comments.length > MAX_COMMENTS_LENGTH - 20
                        ? "text-orange-600"
                        : ""
                    }`}
                  >
                    {comments.trim() ? "Notas agregadas" : ""}
                  </span>
                )}
              </div>
            </div>
          </form>
        </div>

        <DialogFooter className="px-6 py-4 bg-gray-50 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            className="px-6"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            onClick={handleSubmit}
            className="px-6 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-md hover:shadow-lg"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Agregar {quantity > 1 ? `${quantity}x` : ""} al carrito
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
