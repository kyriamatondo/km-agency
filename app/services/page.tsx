"use client";
import ServiceCard from "@/app/components/ServiceCard";
import { Monitor, Palette, Camera, Share2, FileUser } from "lucide-react";

const services = [
  {
    title: "Création de sites web",
    description:
      "Portfolio, Vitrine, E-Commerce. Des sites rapides, optimisés et sur mesure.",
    icon: Monitor,
  },
  {
    title: "Design graphique",
    description:
      "Flyers, Affiches, Identité visuelle. Nous créons l'image qui vous ressemble.",
    icon: Palette,
  },
  {
    title: "Photos & Vidéos Pro",
    description:
      "Couverture d'événements, branding visuel et contenus pour réseaux sociaux.",
    icon: Camera,
  },
  {
    title: "Gestion Réseaux Sociaux",
    description:
      "Boostez votre présence sur Facebook, Instagram et WhatsApp Business.",
    icon: Share2,
  },
  {
    title: "CV Professionnels",
    description:
      "Mise en valeur de votre parcours avec des designs modernes et percutants.",
    icon: FileUser,
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[#007AFF] font-black uppercase tracking-[0.3em] text-sm mb-4">
              Nos Services
            </h2>
            <p className="text-4xl md:text-5xl font-black text-[#0F172A] leading-tight">
              Des solutions créatives pour <br />
              <span className="text-slate-400">propulser votre business.</span>
            </p>
          </div>
          <p className="text-slate-500 max-w-xs text-sm font-medium">
            Une expertise pluridisciplinaire pour répondre à tous vos besoins
            digitaux.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              index={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}

          {/* Carte Spéciale CTA (pour boucher le trou de la grille) */}
          <div className="p-8 rounded-[32px] bg-[#007AFF] flex flex-col justify-center items-center text-center text-white">
            <h3 className="text-2xl font-black mb-4">
              Besoin d'un projet sur mesure ?
            </h3>
            <button className="bg-white text-[#007AFF] px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
              Contactez-nous
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
