import Link from 'next/link';
import { Taco } from 'lucide-react';

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/about' },
  { label: 'Menú', href: '/menu' },
  { label: 'Contacto', href: '/contact' },
];

export const Footer = () => {
  return (
    <footer className="bg-[#2C2A29] text-white">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <div className="flex items-center space-x-2 text-2xl font-bold mb-6 md:mb-0">
            <Taco className="h-8 w-8 text-primary" />
            <span>Taquería del Abuelo</span>
          </div>
          <nav className="flex flex-wrap justify-center space-x-6 mb-6 md:mb-0">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Taquería del Abuelo. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};