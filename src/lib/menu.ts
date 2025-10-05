export type FeatureDish = {
  nombre: string;
  precio: string;
  image: string;
  descripcion: string;
};

export type Dish = {
  nombre: string;
  precio: string;
};

export type MenuInfo = {
  header: {
    title: string;
    subtitle: string;
  };
  featured: {
    title: string;
    featuredDishes: FeatureDish[];
  };
  otherDishes: {
    title: string;
    firstOption: {
      title: string;
      dishes: Dish[];
    };
    secondOption: {
      title: string;
      dishes: Dish[];
    };
  };
  drinks: Dish[];
  cta: {
    icono: string;
    titulo: string;
    parrafo: (businessName: string) => string;
    textoBoton: string;
    enlaceBoton: string;
  };
};

export const MENU: MenuInfo = {
  header: {
    title: "Nuestro Sabor",
    subtitle: "Ingredientes frescos y recetas de familia en cada platillo.",
  },
  featured: {
    title: "Tacos 🌮",
    featuredDishes: [
      {
        nombre: "Taco de Bisteck de Res",
        precio: "$18",
        image: "/images/tacos/taco-de-bisteck.jpg",
        descripcion: "Bistec jugoso y tierno.",
      },
      {
        nombre: "Taco de Lengua de Res",
        precio: "$22",
        image: "/images/tacos/taco-de-lengua.jpg",
        descripcion: "Lengua suave y sabrosa.",
      },
      {
        nombre: "Taco de Longaniza",
        precio: "$18",
        image: "/images/tacos/taco-de-longaniza.jpg",
        descripcion: "Longaniza ahumada con especias.",
      },
    ],
  },
  otherDishes: {
    title: "Órdenes para Compartir 👐",
    firstOption: {
      title: "Órdenes",
      dishes: [
        { nombre: "Rib-Eye", precio: "$120" },
        { nombre: "Arrachera", precio: "$120" },
        { nombre: "Longaniza", precio: "$120" },
        { nombre: "Carne al Pastor", precio: "$120" },
        { nombre: "Lengua", precio: "$160" },
      ],
    },
    secondOption: {
      title: "Medias Órdenes",
      dishes: [
        { nombre: "Rib-Eye", precio: "$90" },
        { nombre: "Arrachera", precio: "$90" },
        { nombre: "Longaniza", precio: "$90" },
        { nombre: "Carne al Pastor", precio: "$90" },
        { nombre: "Lengua", precio: "$120" },
      ],
    },
  },
  drinks: [
    { nombre: "Agua de Sabor (1/2L)", precio: "$15" },
    { nombre: "Agua de Sabor (1L)", precio: "$25" },
    { nombre: "Coca-Cola (1/2L / Tapa rosca)", precio: "$20" },
    { nombre: "Coca-Cola (1L / Tapa rosca)", precio: "$25" },
    { nombre: "Refrescos de Sabor", precio: "$16" },
    { nombre: "Cerveza Modelo", precio: "$30" },
    { nombre: "Michelada", precio: "$35" },
  ],
  cta: {
    icono: "🌮",
    titulo: "¿List@ para ordenar?",
    parrafo: (businessName: string) =>
      `Haz tu pedido por WhatsApp y disfruta del sabor de ${businessName} en casa.`,
    textoBoton: "¡Pide ahora!",
    enlaceBoton: "#dishes",
  },
};
