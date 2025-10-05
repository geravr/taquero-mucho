"use client";

import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";
import { BUSINESS } from "@/lib/business";

export function Footer() {
  const navItems = NAV_ITEMS;
  return (
    <footer className="bg-gray-900 text-white py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-center md:justify-between items-center gap-6 md:gap-0">
          <Link href="/" className="text-xl md:text-2xl font-bold text-orange-600">
            {BUSINESS.name}
          </Link>
          <ul className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8 text-center">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-gray-300 hover:text-white transition-colors text-sm md:text-base">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-400 text-center order-first md:order-last">
            © {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}