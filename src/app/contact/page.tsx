"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTA } from "@/components/CTA";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast"; // Asumiendo que existe o usar Sonner directamente
import { Toaster } from "@/components/ui/sonner"; // Usando Sonner para toasts
import { toast } from "sonner";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/about" },
  { label: "Menú", href: "/menu" },
  { label: "Contacto", href: "/contact" },
];

const formSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres."),
  email: z.string().email("Debe ser un email válido."),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres."),
});

type FormData = z.infer<typeof formSchema>;

export default function Contact() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: FormData) => {
    // Simulación de envío (en producción, aquí iría la llamada a API)
    console.log("Datos del formulario:", data);
    toast.success("¡Mensaje enviado exitosamente! Te contactaremos pronto.");
    form.reset();
  };

  return (
    <div className="min-h-screen pt-16">
      <Toaster /> {/* Para mostrar toasts de Sonner */}
      <Navbar navItems={navItems} />
      
      {/* EncabezadoDePagina */}
      <section className="py-20 bg-white border-b-4 border-orange-600 border-t-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-800">Ponte en Contacto</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            ¿Tienes preguntas, sugerencias o quieres reservar para un evento? Nos encantaría escucharte.
          </p>
        </div>
      </section>

      {/* InfoYFormulario */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
          {/* Columna Izquierda: Información */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Información</h3>
              <p className="text-gray-600 mb-4">
                <strong>Dirección:</strong><br />
                Insurgentes #63, Cañadas de Obregón
              </p>
              <p className="text-gray-600 mb-4">
                <strong>Teléfono:</strong><br />
                <a href="tel:+5213781421812" className="text-orange-600 hover:underline">+52 1 378 142 1812</a>
              </p>
              <p className="text-gray-600 mb-8">
                <strong>Email:</strong><br />
                <a href="mailto:contacto@taqueriadelabuelo.com" className="text-orange-600 hover:underline">contacto@taqueriadelabuelo.com</a>
              </p>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Horarios</h3>
              <p className="text-gray-600">Jueves a Domingo: 6:00pm - 11:00pm</p>
            </div>
          </div>

          {/* Columna Derecha: Formulario */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Envíanos un Mensaje</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tu Nombre</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Ingresa tu nombre"
                          className="border-2 border-orange-300 focus:border-orange-600 focus:ring-orange-600 rounded-lg"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tu Correo Electrónico</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Ingresa tu email"
                          className="border-2 border-orange-300 focus:border-orange-600 focus:ring-orange-600 rounded-lg"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tu Mensaje</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Cuéntanos más..."
                          className="border-2 border-orange-300 focus:border-orange-600 focus:ring-orange-600 rounded-lg min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700">
                  Enviar Mensaje
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Encuéntranos Aquí</h2>
          <div className="border-4 border-orange-600 rounded-lg overflow-hidden shadow-lg">
            <AspectRatio ratio={16 / 9}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.1234567890123!2d-102.707123456789!3d20.707123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842a7f123456789%3A0x123456789abcdef!2sInsurgentes%2063%2C%20Cañadas%20de%20Obregón%2C%20Jal.%2C%20M%C3%A9xico!5e0!3m2!1ses!2smx!4v1720000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Taquería del Abuelo"
              />
            </AspectRatio>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        icono="📍"
        titulo="¡Te Esperamos!"
        parrafo="Ven y disfruta del auténtico sabor de la tradición en un ambiente cálido y familiar."
        textoBoton="Ver Menú"
        enlaceBoton="/menu"
      />

      <Footer navItems={navItems} />
    </div>
  );
}