export type BusinessInfo = {
  name: string;
  description: string;
  logoSrc: string; // public path
  phone: string; // display format
  phoneHref: string; // tel: link
  whatsapp: string; // E.164 digits only for wa.me
  email: string;
  location: {
    addressLine: string; // display address
    mapEmbedSrc: string; // Google Maps iframe src
  };
  hours: string; // human readable schedule
};

export const BUSINESS: BusinessInfo = {
  name: "Taquero Mucho",
  description:
    "Taquería artesanal con sabor auténtico. Tacos, bebidas y buen ambiente.",
  logoSrc: "/logo-taqueria.png",
  phone: "+52 1 55 8000 1970",
  phoneHref: "tel:+5215580001970",
  whatsapp: "525580001970",
  email: "hola@taqueromucho.mx",
  location: {
    addressLine: "Av. del Sabor #170, Col. La Salsa, Ciudad del Taco",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.1234567890123!2d-99.167!3d19.432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f92c12345678%3A0xabcdef1234567890!2sAv.%20del%20Sabor%20170%2C%20La%20Salsa%2C%20Ciudad%20del%20Taco!5e0!3m2!1ses!2smx!4v1720000000001",
  },
  hours: "Jueves a Domingo: 6:00pm - 11:00pm",
};
