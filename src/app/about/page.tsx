"use client";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { CTA } from "@/components/CTA";
import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { ABOUT } from "@/lib/about";

// Navbar y Footer ahora se renderizan globalmente desde el layout

export default function About() {
  const teamMembers = ABOUT.teamMembers;

  return (
    <div className="min-h-screen">      
      {/* EncabezadoDePagina */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-800">
            {ABOUT.headline}
          </h1>
          <blockquote className="text-xl italic text-gray-600 border-l-4 border-orange-600 pl-6 py-4 bg-gray-50 rounded-r-lg">
            {ABOUT.quote}
          </blockquote>
        </div>
      </section>

      {/* NuestraHistoria */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Image
              src={ABOUT.imageSrc}
              alt={ABOUT.imageAlt}
              width={600}
              height={400}
              className="rounded-lg shadow-lg filter sepia-[0.3] border-4 border-orange-600"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-orange-600 mb-2 uppercase tracking-wide">{ABOUT.estLabel}</h3>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">{ABOUT.h2Title}</h2>
            <p className="text-gray-600 leading-relaxed">
              {ABOUT.story}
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
        icono={ABOUT.cta.icono}
        titulo={ABOUT.cta.titulo}
        parrafo={ABOUT.cta.parrafo}
        textoBoton={ABOUT.cta.textoBoton}
        enlaceBoton={ABOUT.cta.enlaceBoton}
      />

      {/* Footer global provisto por el layout */}
    </div>
  );
}