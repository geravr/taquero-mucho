"use client";

import { Beef, BookOpen, Heart } from "lucide-react";
import { HOME } from "@/lib/home";

const iconMap = {
  beef: Beef,
  book: BookOpen,
  heart: Heart,
} as const;

export function PropuestaDeValor() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-800">Nuestros Valores</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {HOME.valores.map((valor, index) => {
            const Icon = iconMap[valor.iconKey];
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