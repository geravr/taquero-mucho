export type TeamMember = {
  imageSrc: string;
  name: string;
  role: string;
};

export type AboutCTA = {
  icono: string;
  titulo: string;
  parrafo: string;
  textoBoton: string;
  enlaceBoton: string;
};

export type AboutInfo = {
  headline: string;
  quote: string;
  imageSrc: string;
  imageAlt: string;
  estLabel: string;
  h2Title: string;
  story: string;
  teamMembers: TeamMember[];
  cta: AboutCTA;
  summary: {
    sectionTitle: string;
    heading: string;
    paragraph: string;
    imageSrc: string;
    imageAlt: string;
    linkHref: string;
    linkLabel: string;
  };
};

export const ABOUT: AboutInfo = {
  headline: "Taquería con alma de barrio",
  quote:
    "“Aquí el taco nace de la tradición: carne que se deshebra con ternura, tortillas hechas a mano cada mañana y salsas que llevan el sabor de casa. Ven como estás, siéntete en casa y deja que te cuente un taco de historia.”",
  imageSrc: "/images/about.jpg",
  imageAlt: "Historia de Taquero Mucho",
  estLabel: "EST. 1970",
  h2Title: "Más de Medio Siglo Honrando al Taco",
  story:
    "Nacida en 1970, Taquero Mucho es una taquería ficticia que celebra el taco como patrimonio. Nuestra historia inventada habla de generaciones que se reúnen alrededor de la plancha, de salsas que cuentan cuentos y de tortillas que abrazan cada relleno con cariño. Todo aquí es para que disfrutes y te inspires, manteniendo nuestros platillos intactos.",
  teamMembers: [
    {
      imageSrc: "/images/perfil-1.jpg",
      name: "Valentina Sosa",
      role: "Fundadora",
    },
    {
      imageSrc: "/images/perfil-2.jpg",
      name: "Raúl Chilango",
      role: "Maestro Taquero",
    },
    {
      imageSrc: "/images/perfil-3.jpg",
      name: "Lupita Limón",
      role: "Jefa de Salsa",
    },
  ],
  cta: {
    icono: "🎉🌮",
    titulo: "Tacos que Arman Fiesta",
    parrafo:
      "Lleva el alma de la taquería a tu reunión: carne jugosa, tortillas recién hechas y salsas que prenden el paladar. Nos encargamos de todo para que tú solo disfrutes del momento… y de los tacos.",
    textoBoton: "Cotiza tu Evento",
    enlaceBoton: "/contact",
  },
  summary: {
    sectionTitle: "NUESTRA HISTORIA",
    heading: "Pasión por la Tradición, Desde 1970",
    paragraph:
      "En Taquero Mucho, la historia inventada comienza en 1970. Creamos un ambiente cálido y divertido donde el taco es protagonista. Todo en esta web es ficticio, excepto nuestros deliciosos platillos.",
    imageSrc: "/images/about.jpg",
    imageAlt: "Local de Taquero Mucho",
    linkHref: "/about",
    linkLabel: "Conoce Más",
  },
};
