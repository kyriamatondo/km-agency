"use client";
import { LucideIcon } from "lucide-react";

interface ServiceProps {
  title: string;
  description: string;
  icon: LucideIcon;
  index: number;
}

const ServiceCard = ({
  title,
  description,
  icon: Icon,
  index,
}: ServiceProps) => {
  return (
    <div className="group relative p-8 rounded-[32px] bg-[#0F172A] border border-white/5 overflow-hidden transition-all duration-500 hover:-translate-y-2">
      {/* Effet de Halo Bleu au survol */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#007AFF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#007AFF] transition-all duration-500">
          <Icon
            className="text-[#007AFF] group-hover:text-white transition-colors"
            size={28}
          />
        </div>

        <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
          {title}
        </h3>

        <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
      </div>

      {/* Numéro décoratif en arrière-plan */}
      <span className="absolute -bottom-4 -right-2 text-8xl font-black text-white/[0.03] group-hover:text-[#007AFF]/10 transition-colors">
        0{index + 1}
      </span>
    </div>
  );
};

export default ServiceCard;
