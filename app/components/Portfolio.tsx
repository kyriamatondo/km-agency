"use client";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

// Données fictives pour tes projets. Remplace par tes vrais projets !
const projects = [
  {
    id: 1,
    title:
      "Aapplication de géolocalisation des services de dépannage automobile",
    category: "Site web",
    image: "/proj1.jpg",
    link: "/depannage", // Lien vers la page détail du projet (à créer)
  },

  {
    id: 2,
    title: "Site web 'Portfolio'",
    category: "Développement Web",
    image: "/portfolio.png",
    link: "/portfolio/",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 px-6 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        {/* En-tête de la section Portfolio */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[#007AFF] font-black uppercase tracking-[0.3em] text-sm mb-4">
              Notre Expertise
            </h2>
            <p className="text-4xl md:text-5xl font-black text-[#0F172A] leading-tight">
              Des projets qui <br />
              <span className="text-slate-400">racontent une histoire.</span>
            </p>
          </div>
          <Link
            href="/portfolio"
            className="group relative inline-flex items-center gap-3 text-[#0F172A] px-7 py-3 rounded-full overflow-hidden transition-all border border-slate-300 hover:border-[#007AFF] hover:bg-[#007AFF] hover:text-white"
          >
            <span className="relative z-10 font-bold text-sm">
              Voir tout le portfolio
            </span>
            <ExternalLink
              className="relative z-10 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
              size={18}
            />
          </Link>
        </div>

        {/* Grille des projets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <Link
              href={project.link}
              key={project.id}
              className="group relative block overflow-hidden rounded-[30px] shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-slate-800 to-slate-900">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay sombre au survol */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Contenu textuel et bouton "Voir le projet" */}
                <div className="absolute bottom-6 left-6 right-6 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  <span className="text-sm font-semibold uppercase tracking-wider text-white/70 mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-black leading-tight mb-4">
                    {project.title}
                  </h3>
                  <div className="inline-flex items-center gap-2 bg-[#007AFF] text-white px-6 py-3 rounded-full font-bold text-xs hover:bg-blue-600 transition-colors">
                    VOIR LE PROJET <ExternalLink size={16} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bouton CTA pour une section portfolio plus grande */}
        <div className="text-center mt-20">
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-3 bg-[#0F172A] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-[#007AFF] transition-all"
          >
            <span className="relative z-10">Découvrir tous nos projets</span>
            <ExternalLink
              className="relative z-10 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
              size={18}
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
