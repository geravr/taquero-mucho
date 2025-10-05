"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { ShoppingCart, Trash2, MessageCircle, ForkKnife, MapPin, Check } from "lucide-react";
import { useCart } from "@/store/useCart";
import { toast } from "sonner";
import { BUSINESS } from "@/lib/business";

const addressSchema = z.object({
  address: z.string().min(1, "El domicilio de entrega es requerido."),
});

type AddressFormData = z.infer<typeof addressSchema>;

export function CartSheet() {
  const [editingCommentsId, setEditingCommentsId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>("");
  const MAX_COMMENTS_LENGTH = 160;
  const [addressDialogOpen, setAddressDialogOpen] = useState(false);
  const pathname = usePathname();
  const { cart, updateQuantity, updateComments, removeItem, clearCart, openCart, setOpenCart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const router = useRouter();

  const addressForm = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      address: "",
    },
  });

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
    const whatsappNumber = BUSINESS.whatsapp;
    const message = `Hola, quiero hacer un pedido en ${BUSINESS.name}:\n\n` +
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

  const handleCloseCart = () => {
    if (pathname === '/menu') {
      setOpenCart(false);
    } else {
      router.push('/menu');
      setOpenCart(false);
    }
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
        <SheetContent
          className="w-[380px] sm:w-[480px] p-0 flex flex-col"
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          <div className="p-4 border-b flex items-center justify-between">
            <div>
              <SheetTitle className="flex items-center gap-2">
                Tu Carrito
                <span className="inline-flex items-center justify-center rounded-full bg-orange-100 text-orange-700 text-xs px-2 py-0.5">
                  {cartCount} {cartCount === 1 ? 'platillo' : 'platillos'}
                </span>
              </SheetTitle>
              <SheetDescription>Revisa y actualiza tu pedido.</SheetDescription>
            </div>
            {cart.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearCart}
                className="text-red-600 hover:text-red-800"
              >
                Vaciar
              </Button>
            )}
          </div>
          <div className="p-4 space-y-3 overflow-y-auto flex-1">
            {cart.length === 0 ? (
              <div className="text-center py-10 space-y-4">
                <p className="text-gray-600">Tu carrito está vacío.</p>
                <Button
                  variant="link"
                  className="text-orange-600 hover:bg-orange-50"
                  onClick={() => handleCloseCart()}
                >
                  <ForkKnife className="h-4 w-4 mr-2" />
                  Ver platillos
                </Button>
              
              </div>
            ) : (
              cart.map((item) => {
                const unitPrice = parsePrice(item.price);
                const lineTotal = unitPrice * item.quantity;

                return (
                  <div
                    key={item.id}
                    className="rounded-lg border bg-white p-3 shadow-sm"
                  >
                    <div className="flex items-start justify-between">
                      <div className="min-w-0">
                        <h4 className="font-semibold text-gray-900 truncate">
                          {item.name}
                        </h4>
                        <p className="text-xs text-gray-600">
                          Precio unitario: {item.price}
                        </p>
                        {item.comments && (
                          <p className="mt-1 text-xs text-gray-500 italic line-clamp-2">
                            {item.comments}
                          </p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-800 h-8 px-2"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                          className="h-8 w-8 px-0"
                        >
                          −
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                          className="h-8 w-8 px-0"
                        >
                          +
                        </Button>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-gray-500">Total</p>
                        <p className="text-sm font-semibold text-gray-900">
                          ${lineTotal.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          const nextId = editingCommentsId === item.id ? null : item.id;
                          setEditingCommentsId(nextId);
                          if (nextId) {
                            setEditingText(item.comments || "");
                          }
                        }}
                        className="text-gray-700 hover:text-gray-900"
                      >
                        {editingCommentsId === item.id
                          ? "Ocultar comentarios"
                          : "Editar comentarios"}
                      </Button>

                      {editingCommentsId === item.id && (
                        <div className="mt-2 space-y-2">
                          <Textarea
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value.slice(0, MAX_COMMENTS_LENGTH))}
                            onKeyDown={(e) => {
                              const isSave = (e.key === 'Enter' && (e.metaKey || e.ctrlKey));
                              const isCancel = (e.key === 'Escape');
                              if (isSave) {
                                e.preventDefault();
                                updateComments(item.id, editingText.trim());
                                toast.success('Comentarios actualizados');
                                setEditingCommentsId(null);
                              } else if (isCancel) {
                                e.preventDefault();
                                setEditingText(item.comments || '');
                                setEditingCommentsId(null);
                              }
                            }}
                            placeholder="Ej: Sin cebolla, extra salsa..."
                            className="h-20 text-sm resize-none"
                          />
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>
                              {editingText.length}/{MAX_COMMENTS_LENGTH}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              type="button"
                              size="sm"
                              className="text-blue-700 hover:text-blue-900"
                              variant="outline"
                              onClick={() => {
                                updateComments(item.id, editingText.trim());
                                toast.success('Comentarios actualizados');
                                setEditingCommentsId(null);
                              }}
                            >
                              <Check className="h-4 w-4" />
                              Guardar
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setEditingText(item.comments || '');
                                setEditingCommentsId(null);
                              }}
                            >
                              Cancelar
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}

          </div>
          <div className="p-4 border-t bg-gray-50">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">
                  ${total.toFixed(2)}
                </span>
              </div>
              {cart.length > 0 && (
                <Button
                  onClick={handleOrder}
                  className="w-full mt-2 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Realizar Pedido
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
                        placeholder={`Ej: ${BUSINESS.location.addressLine}`}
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