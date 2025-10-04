"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function ResumenNosotros() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Image
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
            alt="Local de Taquería del Abuelo"
            width={600}
            height={400}
            className="rounded-lg shadow-lg"
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-orange-600 mb-2">NUESTRA HISTORIA</h3>
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Pasión por la Tradición, Desde 2021</h2>
          <p className="text-gray-600 mb-8">
            Somos un negocio familiar de Cañadas de Obregón. Cada taco que servimos es una celebración de la autenticidad, preparado con ingredientes de la más alta calidad y el cariño que nos distingue.
          </p>
          <Link href="/about">
            <Button className="bg-orange-600 hover:bg-orange-700 text-white">
              Conoce Más
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}