export type NavItem = {
  label: string;
  href: string;
  iconKey?: "home" | "users" | "forkKnife" | "phone";
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Inicio", href: "/", iconKey: "home" },
  { label: "Nosotros", href: "/about", iconKey: "users" },
  { label: "Menú", href: "/menu", iconKey: "forkKnife" },
  { label: "Contacto", href: "/contact", iconKey: "phone" },
];