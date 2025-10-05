"use client";

import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Home, Users, ForkKnife, Phone, Menu } from "lucide-react";
import { NAV_ITEMS } from "@/lib/nav";
import { CartSheet } from "@/components/CartSheet";

export function Navbar() {
  const pathname = usePathname();
  const getNavLinkClasses = (href: string) => {
    const isActive = pathname === href;
    return `flex items-center space-x-2 px-3 py-2 rounded-md md:transition-all md:duration-300 ${
      isActive
        ? "bg-orange-50 text-orange-600 shadow-md"
        : "text-gray-700 hover:bg-orange-50 hover:text-orange-600"
    }`;
  };

  const iconMap = {
    home: Home,
    users: Users,
    forkKnife: ForkKnife,
    phone: Phone,
  } as const;

  const navItems = NAV_ITEMS;

  return (
    <nav className="bg-white shadow-md border-b border-orange-100 z-50 relative overflow-visible">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 relative">
          {/* Logo a la izquierda, con un toque sutil de naranja */}
          <Link href="/" className="relative -mb-16 bg-white rounded-full p-1 size-32 shadow-md">
              <Image
                src={BUSINESS.logoSrc}
                alt={BUSINESS.name}
                width={450}
                height={450}
                className="object-contain rounded-full"
              />
          </Link>

          {/* Navegación desktop: Íconos + labels en un contenedor centrado con hover effects */}
          <ul className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.iconKey ? iconMap[item.iconKey] : null;
              return (
                <li key={item.href}>
                  <Link href={item.href} className={getNavLinkClasses(item.href)}>
                    {Icon && <Icon className="h-5 w-5" />}
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Contenedor para botones desktop: Solo Carrito ahora */}
          <div className="hidden md:flex items-center space-x-2">
            <CartSheet />
          </div>

          {/* Trigger para menú móvil: Ícono hamburguesa con naranja */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-orange-600 hover:bg-orange-50 border border-orange-200 p-0 size-12"
              >
                <Menu className="!size-8" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-white border-l-orange-100 data-[state=closed]:duration-0">
              <SheetHeader className="sr-only">
                <SheetTitle>Menú de navegación</SheetTitle>
                <SheetDescription>Enlaces principales del sitio</SheetDescription>
              </SheetHeader>
              <div className="flex flex-col h-full">
                {/* Header del sheet con logo pequeño */}
                <div className="p-4 border-b border-gray-200 flex items-center space-x-3">
                  <Image
                    src={BUSINESS.logoSrc}
                    alt={BUSINESS.name}
                    width={100}
                    height={100}
                    className="h-16 w-auto rounded-full object-contain"
                  />
                </div>

                {/* Lista de navegación vertical con íconos */}
                <ul className="flex-1 p-4 space-y-2">
                  {navItems.map((item) => {
                    const Icon = item.iconKey ? iconMap[item.iconKey] : null;
                    return (
                      <li key={item.href}>
                        <SheetClose asChild>
                          <Link
                            href={item.href}
                            className={`${getNavLinkClasses(item.href)} justify-start w-full`}
                          >
                            {Icon && <Icon className="h-5 w-5 flex-shrink-0" />}
                            <span>{item.label}</span>
                          </Link>
                        </SheetClose>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}