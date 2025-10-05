"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { AddToCartDialog } from "@/components/AddToCartDialog";
import { useCart } from "@/store/useCart";
import { ShoppingCart, Motorcycle } from "lucide-react";
// Navbar y Footer ahora se renderizan globalmente desde el layout

// navItems globales ahora están en el layout

const tacos = [
  { nombre: "Taco de Rib-Eye", precio: "$18", image: "https://static.photos/food/500x500/45", descripcion: "Delicioso Rib-Eye marinado." },
  { nombre: "Taco de Bisteck de Res", precio: "$18", image: "https://static.photos/food/500x500/67", descripcion: "Bistec jugoso y tierno." },
  { nombre: "Taco de Longaniza", precio: "$18", image: "https://static.photos/food/500x500/89", descripcion: "Longaniza ahumada con especias." },
  { nombre: "Taco de Carne al Pastor", precio: "$18", image: "https://static.photos/food/500x500/12", descripcion: "Pastor tradicional con piña." },
  { nombre: "Taco de Lengua de Res", precio: "$22", image: "https://static.photos/food/500x500/34", descripcion: "Lengua suave y sabrosa." },
  { nombre: "Taco de Arrachera", precio: "$18", image: "https://static.photos/food/500x500/56", descripcion: "Arrachera grillada al punto." },
];

const ordenes = [
  { nombre: "Rib-Eye", precio: "$120" },
  { nombre: "Arrachera", precio: "$120" },
  { nombre: "Longaniza", precio: "$120" },
  { nombre: "Carne al Pastor", precio: "$120" },
  { nombre: "Lengua", precio: "$160" }
];

const mediasOrdenes = [
  { nombre: "Rib-Eye", precio: "$90" },
  { nombre: "Arrachera", precio: "$90" },
  { nombre: "Longaniza", precio: "$90" },
  { nombre: "Carne al Pastor", precio: "$90" },
  { nombre: "Lengua", precio: "$120" }
];

const bebidas = [
  { nombre: "Aguas de Sabor (1L / 1/2L)", precio: "$25 / $15" },
  { nombre: "Coca-Cola (1/2L / Tapa rosca)", precio: "$20 / $25" },
  { nombre: "Refrescos de Sabores", precio: "$16" },
  { nombre: "Cerveza Modelo", precio: "$30" },
  { nombre: "Michelada", precio: "$35" }
];

export default function Menu() {
  const { setOpenCart } = useCart();

  return (
    <div className="min-h-screen">
      {/* Header simple matching image */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-orange-600">Nuestro Sabor</h1>
          <p className="text-xl text-gray-700">Ingredientes frescos y recetas de familia en cada platillo.</p>
        </div>
      </section>

      {/* Contenedor Principal del Menú */}
      <div className="bg-orange-50" id="dishes">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          
          {/* Sección: Tacos - 3-column grid with images */}
          <section className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 border-b-4 border-orange-600 pb-4 inline-block">Tacos</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {tacos.map((taco, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <Image 
                    src={taco.image} 
                    alt={taco.nombre} 
                    width={300} 
                    height={200} 
                    className="w-full h-48 object-cover" 
                  />
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">{taco.nombre}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{taco.descripcion}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-800">
                        {taco.precio}
                      </span>
                      <AddToCartDialog 
                        name={taco.nombre} 
                        price={taco.precio} 
                        buttonText="Agregar" 
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Sección: Órdenes para Compartir - Two columns */}
          <section className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 border-b-4 border-orange-600 pb-4 inline-block">Órdenes para Compartir</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold text-orange-600 mb-6 text-center md:text-left">Órdenes</h3>
                <div className="space-y-4">
                  {ordenes.map((orden, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-medium text-gray-800 flex-1">{orden.nombre}</span>
                        <span className="text-lg font-bold text-gray-800 mr-4">{orden.precio}</span>
                        <AddToCartDialog 
                          name={orden.nombre} 
                          price={orden.precio} 
                          buttonText="Agregar" 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-orange-600 mb-6 text-center md:text-left">Medias Órdenes</h3>
                <div className="space-y-4">
                  {mediasOrdenes.map((media, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-medium text-gray-800 flex-1">{media.nombre}</span>
                        <span className="text-lg font-bold text-gray-800 mr-4">{media.precio}</span>
                        <AddToCartDialog 
                          name={media.nombre} 
                          price={media.precio} 
                          buttonText="Agregar" 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Sección: Bebidas */}
          <section className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 border-b-4 border-orange-600 pb-4 inline-block">Bebidas Frescas</h2>
            <div className="space-y-4">
              {bebidas.map((bebida, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-gray-800 flex-1">{bebida.nombre}</span>
                    <span className="text-lg font-bold text-gray-800 mr-4">{bebida.precio}</span>
                    <AddToCartDialog 
                      name={bebida.nombre} 
                      price={bebida.precio} 
                      buttonText="Agregar" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>

      {/* Custom CTA matching image - opens cart */}
      <section className="py-20 bg-orange-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Motorcycle className="w-16 h-16 text-orange-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6 text-gray-800">¿Listo para ordenar?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">Haz tu pedido por WhatsApp y disfruta del auténtico sabor del Abuelo en casa.</p>
          <Button 
            size="lg" 
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 text-lg font-semibold"
            onClick={() => setOpenCart(true)}
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            ¡Pide ahora!
          </Button>
        </div>
      </section>

      {/* Footer global provisto por el layout */}
    </div>
  );
}