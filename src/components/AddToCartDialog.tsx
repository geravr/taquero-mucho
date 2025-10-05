"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { useCart } from "@/store/useCart";
import { toast } from "sonner";

interface AddToCartDialogProps {
  name: string;
  price: string;
  buttonText?: string; // Nueva prop opcional para texto del botón trigger
}

export function AddToCartDialog({ name, price, buttonText }: AddToCartDialogProps) {
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [comments, setComments] = useState("");
  const { addItem, setOpenCart } = useCart();

  // Usar buttonText si se proporciona, sino el precio
  const triggerText = buttonText || price;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity > 0) {
      addItem({ name, price, quantity, comments });
      toast.success(`${quantity} x ${name} agregado al carrito`, {
        action: {
          label: "Ver pedido",
          onClick: () => setOpenCart(true),
        },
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
          className={`bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-full px-6 py-2 text-sm min-w-[70px] flex-shrink-0 ${
            buttonText === 'Agregar' ? 'w-auto' : ''
          }`}
        >
          {triggerText}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Agregar {name} al carrito</DialogTitle>
          <DialogDescription>
            Precio: {price} | Especifica la cantidad y agrega comentarios si lo deseas.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="quantity">Cantidad</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <Label htmlFor="comments">Comentarios (opcional)</Label>
            <Textarea
              id="comments"
              placeholder="Ej: Sin cebolla, extra salsa..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="w-full"
            />
          </div>
          <DialogFooter>
            <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700">
              Agregar al Carrito
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}