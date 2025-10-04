"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  navItems: NavItem[];
}

export function Navbar({ navItems }: NavbarProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Labels del menú base
  const navTextClasses = "transition-colors";

  // Clases para active: color naranja y underline
  const getNavLinkClasses = (href: string) => {
    const isActive = pathname === href;
    return `${navTextClasses} ${isActive ? 'text-orange-600 underline underline-offset-4' : 'text-black hover:text-orange-600'}`;
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md" : "bg-white/20"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo en contenedor cuadrado con esquinas redondeadas y bg-white */}
          <Link href="/" className="flex items-center" onClick={closeMobileMenu}>
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center shadow-md p-1 translate-y-2">
              <Image
                src="/logo-taqueria.png"
                alt="Taquería del Abuelo"
                width={120}
                height={120}
                className="h-18 w-auto object-contain"
              />
            </div>
          </Link>

          {/* Menú de navegación para desktop */}
          <ul className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={getNavLinkClasses(item.href)} onClick={closeMobileMenu}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Botón WhatsApp para desktop */}
          <Button asChild variant="default" className="bg-orange-600 hover:bg-orange-700 hidden md:block">
            <Link href="https://wa.me/523331234567?text=Hola%20quiero%20pedir%20en%20Taquer%C3%ADa%20del%20Abuelo" target="_blank" rel="noopener noreferrer">
              Pide por WhatsApp
            </Link>
          </Button>

          {/* Botón hamburguesa para móvil */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden bg-white shadow-sm"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Menú móvil dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-lg animate-in slide-in-from-top-2 duration-300">
            <ul className="flex flex-col space-y-4 p-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${getNavLinkClasses(item.href)} py-2 block`}
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-gray-200">
                <Button
                  asChild
                  variant="default"
                  className="w-full bg-orange-600 hover:bg-orange-700"
                  onClick={closeMobileMenu}
                >
                  <Link href="https://wa.me/523331234567?text=Hola%20quiero%20pedir%20en%20Taquer%C3%ADa%20del%20Abuelo" target="_blank" rel="noopener noreferrer">
                    Pide por WhatsApp
                  </Link>
                </Button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}