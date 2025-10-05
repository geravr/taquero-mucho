"use client";

import { Hero } from "@/components/Hero";
import { PropuestaDeValor } from "@/components/PropuestaDeValor";
import { ResumenNosotros } from "@/components/ResumenNosotros";
import { MenuDestacado } from "@/components/MenuDestacado";

export default function Home() {
  return (
    <div>
      <Hero />
      <PropuestaDeValor />
      <ResumenNosotros />
      <MenuDestacado />
    </div>
  );
}