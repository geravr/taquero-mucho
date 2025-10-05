"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ForkKnife } from "lucide-react";
import { HOME } from "@/lib/home";

export function Hero() {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center justify-center text-center text-white"
      style={{ backgroundImage: `url('${HOME.hero.backgroundImageSrc}')` }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          {HOME.hero.headline}
        </h1>
        <p className="text-xl mb-8">
          {HOME.hero.subheadline}
        </p>
        <Link href={HOME.hero.ctaHref}>
          <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-3">
            <ForkKnife className="h-5 w-5 mr-2" />
            {HOME.hero.ctaLabel}
          </Button>
        </Link>
      </div>
    </section>
  );
}