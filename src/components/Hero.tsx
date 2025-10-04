"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-screen bg-cover bg-center flex items-center justify-center text-center text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          El auténtico sabor de México, directo al corazón.
        </h1>
        <p className="text-xl mb-8">
          Ingredientes frescos, recetas tradicionales y la pasión de nuestra familia en cada taco.
        </p>
        <Link href="/menu">
          <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-3">
            Ver Menú
          </Button>
        </Link>
      </div>
    </section>
  );
}