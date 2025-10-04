import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Taquería del Abuelo",
  description: "El auténtico sabor de México, directo al corazón.",
};

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/about" },
  { label: "Menú", href: "/menu" },
  { label: "Contacto", href: "/contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} antialiased`}>
        <Navbar navItems={navItems} />
        <main className="pt-16 min-h-screen">{children}</main>
        <Footer navItems={navItems} />
      </body>
    </html>
  );
}