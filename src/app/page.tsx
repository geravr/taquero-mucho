import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { MenuItemCard } from '@/components/menu-item-card';
import { Leaf, Flame, HeartHandshake } from 'lucide-react';

const valueProps = [
  {
    icon: <Leaf className="h-12 w-12 text-primary" />,
    title: "Ingredientes Frescos",
    text: "Seleccionamos la mejor carne y verduras frescas para garantizar un sabor inigualable."
  },
  {
    icon: <Flame className="h-12 w-12 text-primary" />,
    title: "Recetas de Familia",
    text: "Nuestra sazón es un legado de recetas que han pasado de generación en generación."
  },
  {
    icon: <HeartHandshake className="h-12 w-12 text-primary" />,
    title: "Hecho con Pasión",
    text: "Somos una familia que ama compartir su pasión por la auténtica comida mexicana."
  }
];

const featuredMenuItems = [
  {
    imagenSrc: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=2071&auto=format&fit=crop",
    nombre: "Taco al Pastor",
    precio: "$18"
  },
  {
    imagenSrc: "https://images.unsplash.com/photo-1627907222043-9c10d8e80673?q=80&w=1932&auto=format&fit=crop",
    nombre: "Taco de Rib-Eye",
    precio: "$18"
  },
  {
    imagenSrc: "https://images.unsplash.com/photo-1565299589934-75b7b88a74a9?q=80&w=1948&auto=format&fit=crop",
    nombre: "Taco de Arrachera",
    precio: "$18"
  }
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        <Image
          src="https://images.unsplash.com/photo-1565299589934-75b7b88a74a9?q=80&w=1948&auto=format&fit=crop"
          alt="Tacos de fondo"
          layout="fill"
          objectFit="cover"
          className="z-0"
          priority
        />
        <div className="relative z-20 max-w-3xl px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4">
            El auténtico sabor de México, directo al corazón.
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Ingredientes frescos, recetas tradicionales y la pasión de nuestra familia en cada taco.
          </p>
          <Button asChild size="lg" className="text-lg">
            <Link href="/menu">Ver Menú</Link>
          </Button>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Nuestros Valores</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-12">Estamos comprometidos a brindarte la mejor experiencia de comida mexicana.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {valueProps.map((prop, index) => (
              <div key={index} className="flex flex-col items-center">
                {prop.icon}
                <h3 className="text-2xl font-bold mt-6 mb-2">{prop.title}</h3>
                <p className="text-muted-foreground">{prop.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Summary Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1557844352-761f2565b576?q=80&w=1974&auto=format&fit=crop"
                alt="Dueño de la taquería"
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div>
              <p className="text-primary font-semibold uppercase tracking-wider mb-2">NUESTRA HISTORIA</p>
              <h2 className="text-4xl font-bold mb-4">Pasión por la Tradición, Desde 2021</h2>
              <p className="text-muted-foreground mb-6">
                Somos un negocio familiar de Cañadas de Obregón. Cada taco que servimos es una celebración de la autenticidad, preparado con ingredientes de la más alta calidad y el cariño que nos distingue.
              </p>
              <Button asChild variant="outline" size="lg">
                <Link href="/about">Conoce Más</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">Lo Más Pedido</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredMenuItems.map((item, index) => (
              <MenuItemCard key={index} {...item} />
            ))}
          </div>
          <Button asChild size="lg" className="text-lg">
            <Link href="/menu">Ver Menú Completo</Link>
          </Button>
        </div>
      </section>
    </>
  );
}