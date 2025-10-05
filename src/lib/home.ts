export type HomeHero = {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
  backgroundImageSrc: string; // public path
};

export type HomeValuesItem = {
  iconKey: "beef" | "book" | "heart";
  title: string;
  text: string;
};

export type HomeInfo = {
  hero: HomeHero;
  valores: HomeValuesItem[];
};

export const HOME: HomeInfo = {
  hero: {
    headline: "El auténtico sabor de México, directo al corazón.",
    subheadline:
      "Ingredientes frescos, recetas tradicionales y la pasión de nuestra familia en cada taco.",
    ctaLabel: "Ver Menú",
    ctaHref: "/menu",
    backgroundImageSrc: "/images/hero-bg.jpg",
  },
  valores: [
    {
      iconKey: "beef",
      title: "Productos de Calidad",
      text:
        "Utilizamos ingredientes locales y de temporada para ofrecerte siempre el mejor sabor.",
    },
    {
      iconKey: "book",
      title: "Tradición Viva",
      text:
        "Cada platillo lleva la esencia de nuestras raíces, cocinado con el cariño de siempre.",
    },
    {
      iconKey: "heart",
      title: "Servicio con Amor",
      text:
        "Te recibimos como en casa, porque aquí cada comensal es parte de la familia.",
    },
  ],
};