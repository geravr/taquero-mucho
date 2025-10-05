"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "./MenuItemCard";
import { ForkKnife } from "lucide-react";

export function MenuDestacado() {
  const menuItems = [
    { imagenSrc: "/images/tacos/taco-de-pastor.jpg", nombre: "Taco de Carne al Pastor", precio: "$18" },  
    { imagenSrc: "/images/tacos/taco-de-rib-eye.jpg", nombre: "Taco de Rib-Eye", precio: "$18" },
    { imagenSrc: "/images/tacos/taco-de-arrachera.jpg", nombre: "Taco de Arrachera", precio: "$18" },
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