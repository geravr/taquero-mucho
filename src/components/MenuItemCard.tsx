"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

interface MenuItemCardProps {
  imagenSrc: string;
  nombre: string;
  precio: number;
}

export function MenuItemCard({ imagenSrc, nombre, precio }: MenuItemCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg">
      <Image src={imagenSrc} alt={nombre} width={300} height={200} className="w-full h-48 object-cover object-[25%_75%]" />
      <CardContent className="p-4 text-center">
        <h3 className="text-xl font-semibold mb-2">{nombre}</h3>
        <p className="text-2xl font-bold text-orange-600">${precio}</p>
      </CardContent>
    </Card>
  );
}