import Image from 'next/image';

interface MenuItemCardProps {
  imagenSrc: string;
  nombre: string;
  precio: string;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ imagenSrc, nombre, precio }) => {
  return (
    <div className="text-center flex flex-col items-center">
      <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden shadow-lg">
        <Image
          src={imagenSrc}
          alt={nombre}
          layout="fill"
          objectFit="cover"
        />
      </div>
      <h3 className="mt-4 text-xl font-bold">{nombre}</h3>
      <p className="mt-1 text-lg font-semibold text-primary">{precio}</p>
    </div>
  );
};