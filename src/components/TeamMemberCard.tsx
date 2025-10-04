"use client";

import Image from "next/image";

interface TeamMemberCardProps {
  imageSrc: string;
  name: string;
  role: string;
}

export function TeamMemberCard({ imageSrc, name, role }: TeamMemberCardProps) {
  return (
    <div className="text-center">
      <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-orange-600 shadow-lg">
        <Image
          src={imageSrc}
          alt={name}
          width={96}
          height={96}
          className="w-full h-full object-cover"
        />
      </div>
      <h4 className="text-xl font-semibold text-gray-800 mb-2">{name}</h4>
      <p className="text-gray-600 font-medium">{role}</p>
    </div>
  );
}