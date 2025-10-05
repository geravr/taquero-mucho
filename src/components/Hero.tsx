"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ForkKnife } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen bg-cover bg-center flex items-center justify-center text-center text-white" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          El auténtico sabor de México, directo al corazón.
        </h1>
        <p className="text-xl mb-8">
          Ingredientes frescos, recetas tradicionales y la pasión de nuestra familia en cada taco.
        </p>
        <Link href="/menu">
          <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-3 flex items-center gap-2">
            <ForkKnife className="h-5 w-5" />
            Ver Menú
          </Button>
        </Link>
      </div>
    </section>
  );
}