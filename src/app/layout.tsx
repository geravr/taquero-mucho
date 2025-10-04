import type { Metadata } from "next";
import { Geist } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = Geist;
const geistMono = GeistMono;

export const metadata: Metadata = {
  title: "Taquería del Abuelo",
  description: "El auténtico sabor de México, directo al corazón.",
};

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Nosotros', href: '/about' },
  { label: 'Menú', href: '/menu' },
  { label: 'Contacto', href: '/contact' },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar navLinks={navLinks} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}