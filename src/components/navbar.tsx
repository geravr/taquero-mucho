"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Taco } from 'lucide-react';

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  navLinks: NavLink[];
}

export const Navbar: React.FC<NavbarProps> = ({ navLinks }) => {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navTextColor = hasScrolled ? 'text-foreground' : 'text-white';

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        hasScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link href="/" className={`flex items-center space-x-2 text-2xl font-bold ${navTextColor} hover:text-primary transition-colors`}>
              <Taco className="h-8 w-8 text-primary" />
              <span>Taquería del Abuelo</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${navTextColor} hover:text-primary`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
            <a 
              href="https://wa.me/521234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 transition-colors"
            >
              Pide por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};