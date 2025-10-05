"use client";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { CTA } from "@/components/CTA";
import Image from "next/image";

// Navbar y Footer ahora se renderizan globalmente desde el layout

export default function About() {
  const teamMembers = [
    { imageSrc: "/images/perfil-1.jpg", name: "Valentina Sosa", role: "Fundadora" },
    { imageSrc: "/images/perfil-2.jpg", name: "Raúl Chilango", role: "Maestro Taquero" },
    { imageSrc: "/images/perfil-3.jpg", name: "Lupita Limón", role: "Jefa de Salsa" },
  ];

  return (
    <div className="min-h-screen">      
      {/* EncabezadoDePagina */}
      <section className="py-20 bg-white">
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
              src="/images/about.jpg"
              alt="Historia de Taquero Mucho"
              width={600}
              height={400}
              className="rounded-lg shadow-lg filter sepia-[0.3] border-4 border-orange-600"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-orange-600 mb-2 uppercase tracking-wide">EST. 1970</h3>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Más de Medio Siglo Honrando al Taco</h2>
            <p className="text-gray-600 leading-relaxed">
              Nacida en 1970, Taquero Mucho es una taquería ficticia que celebra el taco como patrimonio. Nuestra historia inventada habla de generaciones que se reúnen alrededor de la plancha, de salsas que cuentan cuentos y de tortillas que abrazan cada relleno con cariño. Todo aquí es para que disfrutes y te inspires, manteniendo nuestros platillos intactos.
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
        titulo="Tacos que Arman Fiesta"
        parrafo="Lleva el alma de la taquería a tu reunión: carne jugosa, tortillas recién hechas y salsas que prenden el paladar. Nos encargamos de todo para que tú solo disfrutes del momento… y de los tacos."
        textoBoton="Cotiza tu Evento"
        enlaceBoton="/contact"
      />

      {/* Footer global provisto por el layout */}
    </div>
  );
}