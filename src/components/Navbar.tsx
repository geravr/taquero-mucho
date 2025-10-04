"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Home, Users, ForkKnife, Phone, MessageCircle } from "lucide-react";
import { CartSheet } from "@/components/CartSheet";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavbarProps {
  navItems: NavItem[];
}

export function Navbar({ navItems }: NavbarProps) {
  const pathname = usePathname();

  // Configuración de items con íconos temáticos (sorprendente toque visual)
  const fullNavItems: NavItem[] = [
    { label: "Inicio", href: "/", icon: Home },
    { label: "Nosotros", href: "/about", icon: Users },
    { label: "Menú", href: "/menu", icon: ForkKnife },
    { label: "Contacto", href: "/contact", icon: Phone },
  ];

  const getNavLinkClasses = (href: string) => {
    const isActive = pathname === href;
    return `flex items-center space-x-2 px-3 py-2 rounded-md transition-all duration-300 ${
      isActive
        ? "bg-orange-50 text-orange-600 shadow-md"
        : "text-gray-700 hover:bg-orange-50 hover:text-orange-600"
    }`;
  };

  const whatsappLink = "https://wa.me/523781421812?text=Hola%20quiero%20pedir%20en%20Taquer%C3%ADa%20del%20Abuelo";

  return (
    <nav className="bg-white shadow-lg border-b border-orange-100 z-50 relative overflow-visible">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 relative">
          {/* Logo a la izquierda, con un toque sutil de naranja */}
          <Link href="/" className="flex items-end group relative z-10">
            <div className="relative -mb-16 bg-white rounded-full p-0.5 shadow-md">
              <Image
                src="/logo-taqueria.png"
                alt="Taquería del Abuelo"
                width={336}
                height={336}
                className="h-28 w-auto rounded-full object-contain transition-transform group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Navegación desktop: Íconos + labels en un contenedor centrado con hover effects */}
          <ul className="hidden md:flex items-center space-x-1">
            {fullNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link href={item.href} className={getNavLinkClasses(item.href)}>
                    <Icon className="h-5 w-5" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Contenedor para botones desktop: WhatsApp y Carrito */}
          <div className="hidden md:flex items-center space-x-2">
            <Button
              asChild
              variant="default"
              className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white shadow-lg items-center space-x-2 px-4 py-2 transition-all duration-300 hover:scale-105"
            >
              <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp</span>
              </Link>
            </Button>
            <CartSheet />
          </div>

          {/* Trigger para menú móvil: Ícono hamburguesa con naranja */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-orange-600 hover:bg-orange-50 border border-orange-200"
              >
                <ForkKnife className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-white border-l-orange-100">
              <div className="flex flex-col h-full">
                {/* Header del sheet con logo pequeño */}
                <div className="p-4 border-b border-gray-200 flex items-center space-x-3">
                  <Image
                    src="/logo-taqueria.png"
                    alt="Taquería del Abuelo"
                    width={60}
                    height={60}
                    className="h-8 w-auto rounded-full object-contain"
                  />
                  <span className="font-bold text-orange-600">Menú</span>
                </div>

                {/* Lista de navegación vertical con íconos */}
                <ul className="flex-1 p-4 space-y-2">
                  {fullNavItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`${getNavLinkClasses(item.href)} justify-start w-full`}
                          onClick={() => {}}
                        >
                          <Icon className="h-5 w-5 flex-shrink-0" />
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Botones en la parte inferior del sheet: WhatsApp y Carrito */}
                <div className="p-4 border-t border-gray-200 space-y-2">
                  <Button
                    asChild
                    variant="default"
                    className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white"
                  >
                    <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Pedir por WhatsApp
                    </Link>
                  </Button>
                  <CartSheet />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}