"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PropuestaDeValor } from "@/components/PropuestaDeValor";
import { ResumenNosotros } from "@/components/ResumenNosotros";
import { MenuDestacado } from "@/components/MenuDestacado";
import { Footer } from "@/components/Footer";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/about" },
  { label: "Menú", href: "/menu" },
  { label: "Contacto", href: "/contact" },
];

export default function Home() {
  return (
    <div className="pt-16">
      <Navbar navItems={navItems} />
      <Hero />
      <PropuestaDeValor />
      <ResumenNosotros />
      <MenuDestacado />
      <Footer navItems={navItems} />
    </div>
  );
}