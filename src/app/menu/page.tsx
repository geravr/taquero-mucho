"use client";
import Image from "next/image";
import { AddToCartDialog } from "@/components/AddToCartDialog";
import { CTA } from "@/components/CTA";
import { BUSINESS } from "@/lib/business";
import { MENU } from "@/lib/menu";

const tacos = MENU.featured.featuredDishes;

export default function Menu() {
  return (
    <div className="min-h-screen">
      {/* Header simple matching image */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-orange-600">
            {MENU.header.title}
          </h1>
          <p className="text-xl text-gray-700">{MENU.header.subtitle}</p>
        </div>
      </section>

      {/* Contenedor Principal del Menú */}
      <div className="bg-orange-50" id="dishes">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Sección: Tacos - 3-column grid with images */}
          <section className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 border-b-4 border-orange-600 pb-4 inline-block">
              {MENU.featured.title}
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {MENU.featured.featuredDishes.map((dish, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-sm overflow-hidden"
                >
                  <Image
                    src={dish.image}
                    alt={dish.nombre}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover lg:object-bottom object-[25%_75%]"
                  />
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">
                      {dish.nombre}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm">
                      {dish.descripcion}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-800">
                        ${dish.precio}
                      </span>
                      <AddToCartDialog
                        name={dish.nombre}
                        price={dish.precio}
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
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 border-b-4 border-orange-600 pb-4 inline-block">
              {MENU.otherDishes.title}
            </h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold text-orange-600 mb-6 text-center md:text-left">
                  {MENU.otherDishes.firstOption.title}
                </h3>
                <div className="space-y-4">
                  {MENU.otherDishes.firstOption.dishes.map((dish, index) => (
                    <div
                      key={index}
                      className="bg-white p-4 rounded-lg shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-medium text-gray-800 flex-1">
                          {dish.nombre}
                        </span>
                        <span className="text-lg font-bold text-gray-800 mr-4">
                          ${dish.precio}
                        </span>
                        <AddToCartDialog
                          name={dish.nombre}
                          price={dish.precio}
                          buttonText="Agregar"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-orange-600 mb-6 text-center md:text-left">
                  {MENU.otherDishes.secondOption.title}
                </h3>
                <div className="space-y-4">
                  {MENU.otherDishes.secondOption.dishes.map((dish, index) => (
                    <div
                      key={index}
                      className="bg-white p-4 rounded-lg shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-medium text-gray-800 flex-1">
                          {dish.nombre}
                        </span>
                        <span className="text-lg font-bold text-gray-800 mr-4">
                          ${dish.precio}
                        </span>
                        <AddToCartDialog
                          name={dish.nombre}
                          price={dish.precio}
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
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 border-b-4 border-orange-600 pb-4 inline-block">
              Bebidas 🥤
            </h2>
            <div className="space-y-4">
              {MENU.drinks.map((bebida, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-gray-800 flex-1">
                      {bebida.nombre}
                    </span>
                    <span className="text-lg font-bold text-gray-800 mr-4">
                      ${bebida.precio}
                    </span>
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

      {/* CTA */}
      <CTA
        icono={MENU.cta.icono}
        titulo={MENU.cta.titulo}
        parrafo={MENU.cta.parrafo(BUSINESS.name)}
        textoBoton={MENU.cta.textoBoton}
        enlaceBoton={MENU.cta.enlaceBoton}
      />
    </div>
  );
}
