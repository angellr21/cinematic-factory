import React from 'react';
import { BentoGrid, BentoGridItem } from './ui/bento-grid';
import { Smartphone, Headphones, Gamepad2, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  {
    title: "Smartphones & Mobile",
    description: "Encuentra los últimos modelos de las mejores marcas mundiales.",
    headerClass: "bg-gradient-to-br from-retail-cobalt to-retail-cyan",
    Icon: Smartphone,
  },
  {
    title: "Audio & Sonido",
    description: "Experiencia auditiva premium con cancelación de ruido activa.",
    headerClass: "bg-gradient-to-br from-retail-cobalt to-retail-neon",
    Icon: Headphones,
  },
  {
    title: "Gaming Zone",
    description: "Componentes y consolas para el rendimiento definitivo.",
    headerClass: "bg-gradient-to-br from-retail-neon to-retail-cobalt",
    Icon: Gamepad2,
  },
  {
    title: "Hogar Inteligente",
    description: "Domótica y seguridad para una vida más simple.",
    headerClass: "bg-gradient-to-br from-retail-cyan to-white/10",
    Icon: Home,
  },
];

export const Categories = () => {
  return (
    <BentoGrid className="max-w-5xl mx-auto">
      {categories.map((item, i) => (
        <BentoGridItem
          key={i}
          title={item.title}
          description={item.description}
          header={<div className={cn("flex flex-1 w-full h-full min-h-[6rem] rounded-xl opacity-20", item.headerClass)} />}
          icon={<item.Icon className="h-4 w-4 text-retail-cyan" />}
          className={cn(
            "bg-slate-950/40 backdrop-blur-md border border-white/5 hover:border-retail-cyan/30 transition-all duration-300",
            i === 0 || i === 3 ? "md:col-span-2" : ""
          )}
        />
      ))}
    </BentoGrid>
  );
};
