"use client";

import Link from "next/link";

interface FooterProps {
  navItems: { label: string; href: string }[];
}

export function Footer({ navItems }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-orange-600 mb-4 md:mb-0">
            Taquería del Abuelo
          </Link>
          <ul className="flex space-x-8 mb-4 md:mb-0">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-gray-300 hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-400">
            © 2025 Taquería del Abuelo. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}