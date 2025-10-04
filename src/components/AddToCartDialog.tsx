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
}

export function AddToCartDialog({ name, price }: AddToCartDialogProps) {
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [comments, setComments] = useState("");
  const addItem = useCart((state) => state.addItem);
  const setCartOpen = useCart((state) => state.setCartOpen);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity > 0) {
      addItem({ name, price, quantity, comments });
      const message = `${quantity} x ${name} ${quantity > 1 ? 'agregados' : 'agregado'} al carrito`;
      toast.success(message, {
        action: {
          label: "Ver pedido",
          onClick: () => setCartOpen(true),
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
        <Button variant="outline" size="sm" className="flex items-center space-x-2 border-orange-300 text-orange-600 hover:bg-orange-50">
          <Plus className="h-4 w-4" />
          <span>Agregar</span>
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