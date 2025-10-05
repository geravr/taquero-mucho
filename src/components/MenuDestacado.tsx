"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "./MenuItemCard";
import { ForkKnife } from "lucide-react";
import { MENU } from "@/lib/menu";

export function MenuDestacado() {

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-800">Lo Más Pedido</h2>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {MENU.featured.featuredDishes.map((item, index) => (
            <MenuItemCard key={index} imagenSrc={item.image} nombre={item.nombre} precio={item.precio} />
          ))}
        </div>
        <div className="text-center">
          <Link href="/menu">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white">
              <ForkKnife className="h-4 w-4 mr-2" />
              Ver Menú Completo
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}