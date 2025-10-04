"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { CTA } from "@/components/CTA";
import Image from "next/image";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/about" },
  { label: "Menú", href: "/menu" },
  { label: "Contacto", href: "/contact" },
];

export default function About() {
  const teamMembers = [
    { imageSrc: "https://static.photos/people/300x300/1", name: "Gilberto Martínez", role: "Dueño de Negocio" },
    { imageSrc: "https://static.photos/people/300x300/2", name: "Saúl Áli Martínez", role: "Taquero" },
    { imageSrc: "https://static.photos/people/300x300/3", name: "Tere Quezada", role: "La mera mera" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar navItems={navItems} />
      
      {/* EncabezadoDePagina */}
      <section className="py-20 bg-white border-b-4 border-orange-600 border-t-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-800">
            Más que una taquería, un templo al taco.
          </h1>
          <blockquote className="text-xl italic text-gray-600 border-l-4 border-orange-600 pl-6 py-4 bg-gray-50 rounded-r-lg">
            “Somos un templo dedicado al taco bien hecho. Aquí la carne se cocina con amor, las tortillas son abrazos de maíz y la salsa… bueno, la salsa es un deporte extremo. Ven con hambre y déjanos hacerte feliz, un taco a la vez.”
          </blockquote>
        </div>
      </section>

      {/* NuestraHistoria */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Image
              src="https://static.photos/food/600x400/138"
              alt="Historia de Taquería del Abuelo"
              width={600}
              height={400}
              className="rounded-lg shadow-lg filter sepia-[0.3] border-4 border-orange-600"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-orange-600 mb-2 uppercase tracking-wide">EST. 2021</h3>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Cuatro Años Compartiendo Sabor y Tradición</h2>
            <p className="text-gray-600 leading-relaxed">
              En Cañadas de Obregón, nuestra taquería nace del amor por la carne de calidad y las recetas que han pasado de generación en generación. Fundada por Gilberto Martínez y su familia, nuestro compromiso es ofrecer un ambiente familiar donde cada bocado es un homenaje a nuestras raíces.
            </p>
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-800">Conoce a Nuestro Equipo</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamMemberCard key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        icono="🎉🌮"
        titulo="La Mejor Opción Para Tus Eventos"
        parrafo="Garantizamos calidad y sabor en cada evento. Ofrecemos los mejores cortes y recetas tradicionales, haciendo de tu celebración una experiencia inolvidable con el mejor sazón."
        textoBoton="Contrataciones"
        enlaceBoton="/contact"
      />

      <Footer navItems={navItems} />
    </div>
  );
}