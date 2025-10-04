"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

interface CTAProps {
  icono: string;
  titulo: string;
  parrafo: string;
  textoBoton: string;
  enlaceBoton: string;
}

export function CTA({ icono, titulo, parrafo, textoBoton, enlaceBoton }: CTAProps) {
  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
    if (enlaceBoton && enlaceBoton.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(enlaceBoton);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // Opcional: actualizar el hash en la URL sin desplazamiento brusco
        history.replaceState(null, "", enlaceBoton);
      }
    }
  };

  return (
    <section className="py-20 bg-orange-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6 text-4xl">{icono}</div>
        <h2 className="text-3xl font-bold mb-6 text-gray-800">{titulo}</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">{parrafo}</p>
        <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3">
          <Link href={enlaceBoton} onClick={handleClick}>{textoBoton}</Link>
        </Button>
      </div>
    </section>
  );
}