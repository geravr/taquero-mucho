"use client";

import { Apple, BookOpen, Heart } from "lucide-react";

const valores = [
  { icon: Apple, title: "Ingredientes Frescos", text: "Seleccionamos la mejor carne y verduras frescas para garantizar un sabor inigualable." },
  { icon: BookOpen, title: "Recetas de Familia", text: "Nuestra sazón es un legado de recetas que han pasado de generación en generación." },
  { icon: Heart, title: "Hecho con Pasión", text: "Somos una familia que ama compartir su pasión por la auténtica comida mexicana." },
];

export function PropuestaDeValor() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-800">Nuestros Valores</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {valores.map((valor, index) => {
            const Icon = valor.icon;
            return (
              <div key={index} className="text-center">
                <Icon className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{valor.title}</h3>
                <p className="text-gray-600">{valor.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}