"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "./MenuItemCard";
import { ForkKnife } from "lucide-react";

export function MenuDestacado() {
  const menuItems = [
    { imagenSrc: "https://static.photos/food/640x360/45", nombre: "Taco al Pastor", precio: "$18" },
    { imagenSrc: "https://static.photos/food/640x360/67", nombre: "Taco de Rib-Eye", precio: "$18" },
    { imagenSrc: "https://static.photos/food/640x360/89", nombre: "Taco de Arrachera", precio: "$18" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-800">Lo Más Pedido</h2>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {menuItems.map((item, index) => (
            <MenuItemCard key={index} {...item} />
          ))}
        </div>
        <div className="text-center">
          <Link href="/menu">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white flex items-center gap-2">
              <ForkKnife className="h-5 w-5" />
              Ver Menú Completo
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}