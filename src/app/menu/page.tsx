"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTA } from "@/components/CTA";
import { AddToCartDialog } from "@/components/AddToCartDialog";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/about" },
  { label: "Menú", href: "/menu" },
  { label: "Contacto", href: "/contact" },
];

const tacos = [
  { nombre: "Taco de Rib-Eye", descripcion: "Delicioso Rib-Eye marinado.", precio: "$18" },
  { nombre: "Taco de Bisteck de Res", descripcion: "Bisteck magro, suave y marinado.", precio: "$18" },
  { nombre: "Taco de Longaniza", descripcion: "Con la preparación y receta de la familia.", precio: "$18" },
  { nombre: "Taco de Carne al Pastor", descripcion: "Sabor tradicional con piña fresca.", precio: "$18" },
  { nombre: "Taco de Lengua de Res", descripcion: "Lengua de res de la mejor calidad.", precio: "$22" },
  { nombre: "Taco de Arrachera", descripcion: "Uno de los favoritos de nuestros clientes.", precio: "$18" }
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
  return (
    <div className="min-h-screen">
      <Navbar navItems={navItems} />
      
      {/* EncabezadoDeMenu */}
      <section className="relative h-96 bg-gradient-to-r from-orange-600 to-orange-700 flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Nuestro Sabor</h1>
          <p className="text-xl md:text-2xl">Ingredientes frescos y recetas de familia en cada platillo.</p>
        </div>
      </section>

      {/* Contenedor Principal del Menú */}
      <div className="bg-orange-50 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Sección: Tacos */}
          <section className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 border-b-4 border-orange-600 pb-4 inline-block">Tacos</h2>
            <div className="space-y-6">
              {tacos.map((taco, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-600">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-gray-800 mb-2">{taco.nombre}</h3>
                      <p className="text-gray-600">{taco.descripcion}</p>
                    </div>
                    <div className="text-right ml-4 space-y-2">
                      <span className="text-2xl font-bold text-orange-600 block">{taco.precio}</span>
                      <AddToCartDialog name={taco.nombre} price={taco.precio} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Sección: Ordenes */}
          <section className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 border-b-4 border-orange-600 pb-4 inline-block">Para Compartir</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold text-orange-600 mb-6 text-center md:text-left">Órdenes</h3>
                <div className="space-y-4">
                  {ordenes.map((orden, index) => (
                    <div key={index} className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
                      <span className="text-lg font-medium text-gray-800 flex-1">{orden.nombre}</span>
                      <div className="text-right space-y-2">
                        <span className="text-xl font-bold text-orange-600 block">{orden.precio}</span>
                        <AddToCartDialog name={orden.nombre} price={orden.precio} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-orange-600 mb-6 text-center md:text-left">Medias Órdenes</h3>
                <div className="space-y-4">
                  {mediasOrdenes.map((media, index) => (
                    <div key={index} className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
                      <span className="text-lg font-medium text-gray-800 flex-1">{media.nombre}</span>
                      <div className="text-right space-y-2">
                        <span className="text-xl font-bold text-orange-600 block">{media.precio}</span>
                        <AddToCartDialog name={media.nombre} price={media.precio} />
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
                <div key={index} className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
                  <span className="text-lg font-medium text-gray-800 flex-1">{bebida.nombre}</span>
                  <div className="text-right space-y-2">
                    <span className="text-xl font-bold text-orange-600 block">{bebida.precio}</span>
                    <AddToCartDialog name={bebida.nombre} price={bebida.precio} />
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>

      {/* CTA */}
      <CTA
        icono="🌮"
        titulo="¿Listo para ordenar?"
        parrafo="Haz tu pedido por WhatsApp y disfruta del auténtico sabor del Abuelo en casa."
        textoBoton="Pedir Ahora"
        enlaceBoton="https://wa.me/523331234567?text=Hola%20quiero%20pedir%20en%20Taquer%C3%ADa%20del%20Abuelo"
      />

      <Footer navItems={navItems} />
    </div>
  );
}