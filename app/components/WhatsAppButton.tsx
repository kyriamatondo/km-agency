"use client";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "+243973354909"; // Ton numéro de l'affiche
  const message = "Bonjour KM Agency, j'aimerais discuter d'un projet.";

  const whatsappUrl = `https://wa.me/${phoneNumber.replace(
    "+",
    ""
  )}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[99] group"
    >
      {/* Effet d'onde (Pulse) */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping group-hover:animate-none"></span>

      {/* Le bouton principal */}
      <div className="relative flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-110">
        <MessageCircle fill="currentColor" size={24} />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap">
          Discuter sur WhatsApp
        </span>
      </div>
    </a>
  );
};

export default WhatsAppButton;
