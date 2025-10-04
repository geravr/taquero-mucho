"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { ShoppingCart, Trash2, MessageCircle, ForkKnife, MapPin } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/store/useCart";
import { toast } from "sonner";

const addressSchema = z.object({
  address: z.string().min(1, "El domicilio de entrega es requerido."),
});

type AddressFormData = z.infer<typeof addressSchema>;

export function CartSheet() {
  const [addressDialogOpen, setAddressDialogOpen] = useState(false);
  const [savedScrollY, setSavedScrollY] = useState(0);
  const pathname = usePathname();
  const { cart, updateQuantity, updateComments, removeItem, clearCart, openCart, setOpenCart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addressForm = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      address: "",
    },
  });

  // Save and restore scroll position to prevent unwanted scrolling to top
  useEffect(() => {
    if (openCart) {
      setSavedScrollY(window.scrollY);
    } else {
      window.scrollTo(0, savedScrollY);
    }
  }, [openCart]);

  const parsePrice = (priceStr: string): number => {
    // Extract numeric value from price string (handles single prices or first in range)
    const match = priceStr.match(/\$(\d+(?:\.\d+)?)/);
    return match ? parseFloat(match[1]) : 0;
  };

  const total = cart.reduce((sum, item) => sum + (parsePrice(item.price) * item.quantity), 0);

  const handleQuantityChange = (id: string, quantity: number) => {
    updateQuantity(id, quantity);
    if (quantity === 0) {
      toast.success("Item removido del carrito");
    }
  };

  const handleClearCart = () => {
    clearCart();
    toast.info("Carrito vaciado");
    setOpenCart(false);
  };

  const handleOrder = () => {
    if (cart.length === 0) {
      toast.error("El carrito está vacío");
      return;
    }
    setAddressDialogOpen(true);
  };

  const onAddressSubmit = (data: AddressFormData) => {
    const whatsappNumber = "523781421812";
    const message = `Hola, quiero hacer un pedido en Taquería del Abuelo:\n\n` +
      cart.map(item => 
        `- ${item.name} x ${item.quantity} ${item.comments ? `(${item.comments})` : ''} - ${item.price}`
      ).join('\n') + 
      `\n\nDomicilio de entrega: ${data.address}` +
      `\n\nTotal: $${total.toFixed(2)}\n\n¡Gracias!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
    toast.success("¡Pedido enviado a WhatsApp!");
    addressForm.reset();
    setAddressDialogOpen(false);
    setOpenCart(false); // Close the cart sheet after sending
  };

  return (
    <>
      <Sheet open={openCart} onOpenChange={setOpenCart}>
        <SheetTrigger asChild>
          <Button variant="outline" className="relative border-orange-300 text-orange-600 hover:bg-orange-50 flex items-center space-x-2 px-3 py-2">
            <ShoppingCart className="h-5 w-5" />
            <span>Mi pedido</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center ml-auto">
                {cartCount}
              </span>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent className="w-[350px] sm:w-[450px] p-0">
          <SheetHeader className="p-4 border-b">
            <SheetTitle>Tu Carrito ({cartCount} items)</SheetTitle>
            <SheetDescription>Revisa y actualiza tu pedido.</SheetDescription>
          </SheetHeader>
          <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
            {cart.length === 0 ? (
              <div className="text-center py-8 space-y-4">
                <p className="text-gray-500">Tu carrito está vacío.</p>
                {pathname === '/menu' ? (
                  <Button 
                    variant="outline" 
                    className="border-orange-300 text-orange-600 hover:bg-orange-50"
                    onClick={() => setOpenCart(false)}
                  >
                    <ForkKnife className="h-4 w-4 mr-2" />
                    Ver Menú
                  </Button>
                ) : (
                  <Button asChild variant="outline" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                    <Link href="/menu">
                      <ForkKnife className="h-4 w-4 mr-2" />
                      Ver Menú
                    </Link>
                  </Button>
                )}
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="border rounded-md p-3 space-y-2 bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-800 truncate">{item.name}</h4>
                      <p className="text-xs text-gray-600">Precio: {item.price}</p>
                      {item.comments && <p className="text-xs text-gray-500 italic line-clamp-1">{item.comments}</p>}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-800 h-6 w-6 p-0 ml-2"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex items-end space-x-2">
                    <div className="flex-1 space-y-1">
                      <Label className="text-xs">Cantidad</Label>
                      <Input
                        type="number"
                        min="0"
                        value={item.quantity}
                        onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                        className="h-8 text-sm w-full"
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label className="text-xs">Comentarios</Label>
                      <Textarea
                        value={item.comments}
                        onChange={(e) => updateComments(item.id, e.target.value)}
                        placeholder="Actualiza..."
                        className="h-16 text-sm resize-none"
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
            {cart.length > 0 && (
              <Button
                variant="outline"
                className="w-full text-sm"
                onClick={handleClearCart}
              >
                Vaciar Carrito
              </Button>
            )}
          </div>
          <div className="p-4 border-t bg-gray-50">
            <div className="text-right space-y-2">
              <div className="flex justify-between text-sm">
                <span>Total:</span>
                <span className="font-bold text-orange-600">${total.toFixed(2)}</span>
              </div>
              {cart.length > 0 && (
                <Button
                  onClick={handleOrder}
                  className="w-full mt-2 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Realizar Pedido</span>
                </Button>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <Dialog open={addressDialogOpen} onOpenChange={setAddressDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Domicilio de Entrega</span>
            </DialogTitle>
            <DialogDescription>
              Ingresa tu dirección completa para completar el pedido.
            </DialogDescription>
          </DialogHeader>
          <Form {...addressForm}>
            <form onSubmit={addressForm.handleSubmit(onAddressSubmit)} className="space-y-4">
              <FormField
                control={addressForm.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Domicilio</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ej: Insurgentes #63, Cañadas de Obregón, Jalisco"
                        className="w-full"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700">
                  Enviar Pedido a WhatsApp
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}