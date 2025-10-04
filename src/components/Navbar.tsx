"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Home, Users, ForkKnife, Phone, MessageCircle } from "lucide-react";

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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const whatsappLink = "https://wa.me/523331234567?text=Hola%20quiero%20pedir%20en%20Taquer%C3%ADa%20del%20Abuelo";

  const navClasses = `sticky top-0 z-50 transition-all duration-300 ease-in-out ${
    isScrolled
      ? "bg-white shadow-lg border-b border-orange-100"
      : "bg-transparent"
  } relative overflow-visible`;

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 relative">
          {/* Logo a la izquierda, con un toque sutil de naranja */}
          <Link href="/" className="flex items-end group relative z-10">
            <div className={`relative ${isScrolled ? "-mb-16" : "-mb-8"} ${isScrolled ? "bg-white shadow-md" : "bg-transparent"} rounded-full p-1 transition-all duration-300`}>
              <Image
                src="/logo-taqueria.png"
                alt="Taquería del Abuelo"
                width={336}
                height={336}
                className={`h-${isScrolled ? "28" : "20"} w-auto rounded-full object-contain transition-transform group-hover:scale-105`}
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

          {/* Botón WhatsApp desktop: Ícono + texto, con animación */}
          <Button
            asChild
            variant="default"
            className={`${
              isScrolled
                ? "bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white shadow-lg"
                : "bg-transparent text-white border border-white/20 hover:bg-white/10"
            } hidden md:flex items-center space-x-2 px-4 py-2 transition-all duration-300 hover:scale-105`}
          >
            <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              <span className={isScrolled ? "" : "hidden sm:inline"}>WhatsApp</span>
            </Link>
          </Button>

          {/* Trigger para menú móvil: Ícono hamburguesa con naranja */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`md:hidden transition-all duration-300 ${
                  isScrolled
                    ? "text-orange-600 hover:bg-orange-50 border border-orange-200"
                    : "text-white hover:bg-white/10 border border-white/20"
                }`}
              >
                <ForkKnife className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className={`w-[300px] sm:w-[400px] transition-all duration-300 ${
              isScrolled ? "bg-white border-l-orange-100" : "bg-white/95 backdrop-blur-sm border-l-orange-100"
            }`}>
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

                {/* Botón WhatsApp en la parte inferior del sheet */}
                <div className="p-4 border-t border-gray-200">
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
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}