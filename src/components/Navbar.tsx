"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  navItems: NavItem[];
}

export function Navbar({ navItems }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Labels del menú siempre en negro para consistencia
  const navTextClasses = "text-black hover:text-orange-600 transition-colors";

  const logoClasses = isScrolled 
    ? "text-2xl font-bold text-gray-900" 
    : "text-2xl font-bold text-black";  // Cambiado a negro también para el logo en estado inicial

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className={`${logoClasses} transition-colors`}>
            Taquería del Abuelo
          </Link>
          <ul className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`${navTextClasses}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild variant="default" className="bg-orange-600 hover:bg-orange-700 hidden md:block">
            <Link href="https://wa.me/523331234567?text=Hola%20quiero%20pedir%20en%20Taquer%C3%ADa%20del%20Abuelo" target="_blank" rel="noopener noreferrer">
              <Phone className="w-4 h-4 mr-2" />
              Pide por WhatsApp
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}