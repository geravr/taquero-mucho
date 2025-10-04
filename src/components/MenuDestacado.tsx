"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "./MenuItemCard";

export function MenuDestacado() {
  const menuItems = [
    { imagenSrc: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", nombre: "Taco al Pastor", precio: "$18" },
    { imagenSrc: "https://images.unsplash.com/photo-1621996346565-e3cdc0f4a39a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", nombre: "Taco de Rib-Eye", precio: "$18" },
    { imagenSrc: "https://images.unsplash.com/photo-1511699656952-34342bb7c2f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", nombre: "Taco de Arrachera", precio: "$18" },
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
              Ver Menú Completo
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}