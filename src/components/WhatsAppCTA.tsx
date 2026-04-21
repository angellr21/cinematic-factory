import React from "react";
import { ShimmerButton } from "./ui/shimmer-button";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface WhatsAppCTAProps {
  message?: string;
  className?: string;
  isFloating?: boolean;
}

export const WhatsAppCTA: React.FC<WhatsAppCTAProps> = ({ 
  message = "¡Hola! Me interesa conocer más sobre los productos de Fulltech VZLA.", 
  className,
  isFloating = false
}) => {
  const phoneNumber = "584246865535"; // Using the number from metadata if available, otherwise a placeholder
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const handleClick = () => {
    window.open(whatsappUrl, "_blank");
  };

  if (isFloating) {
    return (
      <div className="fixed bottom-8 right-8 z-[100] group">
        <div className="absolute -inset-4 bg-retail-cyan/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <ShimmerButton 
          onClick={handleClick}
          className={cn(
            "shadow-2xl backdrop-blur-md bg-black/60 border-retail-cyan/30 flex items-center gap-3 py-4 px-6",
            className
          )}
          shimmerColor="#22d3ee"
        >
          <MessageCircle className="w-6 h-6 text-retail-cyan" />
          <span className="font-bold tracking-wider text-sm uppercase">Asesoría VIP</span>
        </ShimmerButton>
      </div>
    );
  }

  return (
    <ShimmerButton 
      onClick={handleClick}
      className={cn("shadow-xl py-4 px-8 flex items-center gap-3", className)}
      shimmerColor="#22d3ee"
    >
      <MessageCircle className="w-5 h-5 text-retail-cyan" />
      <span className="font-bold tracking-wider uppercase text-xs md:text-sm">Contactar ahora</span>
    </ShimmerButton>
  );
};
