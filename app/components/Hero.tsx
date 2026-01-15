"use client";
import Image from "next/image";
import { ArrowRight, MousePointer2, Zap } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F8FAFC] pt-32 md:pt-44 pb-16">
      {/* Background Decor : Formes organiques pour le dynamisme */}
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[60%] bg-[#007AFF]/5 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[50%] bg-blue-400/10 rounded-full blur-[100px]"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* --- CÔTÉ GAUCHE : TEXTE & IMPACT --- */}
        <div className="space-y-10">
          {/* Badge "Innovation" assorti à la Navbar */}
          <div className="inline-flex items-center gap-3 bg-white border border-slate-200 p-1.5 pr-5 rounded-full shadow-sm hover:shadow-md transition-shadow cursor-default group">
            <div className="bg-[#0F172A] p-2 rounded-full">
              <Zap size={14} className="text-[#007AFF] fill-[#007AFF]" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0F172A]">
              L'agence qui définit le futur
            </span>
          </div>

          {/* Titre avec typographie "Extra-Bold" serrée */}
          <h1 className="text-[clamp(3.5rem,10vw,6.5rem)] font-[950] leading-[0.85] tracking-tighter text-[#0F172A]">
            DESIGN <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007AFF] to-blue-500">
              SANS LIMITES
            </span>
          </h1>

          <p className="text-xl text-slate-500 max-w-lg leading-relaxed font-medium">
            De la stratégie de marque au développement web, nous concevons des
            expériences qui captivent vos clients et boostent votre croissance.
          </p>

          {/* Boutons d'action harmonisés avec la nouvelle esthétique */}
          <div className="flex flex-wrap gap-5 items-center">
            <a
              href="#contact-section"
              className="group relative flex items-center gap-3 bg-[#0F172A] text-white px-8 py-5 rounded-2xl font-black text-sm overflow-hidden hover:bg-[#007AFF] transition-all duration-300"
            >
              <span className="relative z-10">DÉMARRER UN PROJET</span>
              <ArrowRight
                className="relative z-10 group-hover:translate-x-1 transition-transform"
                size={18}
              />
            </a>

            <button className="flex items-center gap-2 text-[#0F172A] font-black text-sm hover:text-[#007AFF] transition-colors px-4 py-2">
              VOIR NOS TRAVAUX
              <div className="w-1.5 h-1.5 bg-[#007AFF] rounded-full animate-bounce"></div>
            </button>
          </div>
        </div>

        {/* --- CÔTÉ DROIT : VISUEL "SIGNATURE" --- */}
        <div className="relative">
          {/* L'élément central inspiré de l'affiche et de la Navbar */}
          <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
            {/* Cadre Principal (Glassmorphism Sombre) */}
            <div className="absolute inset-0 bg-[#0F172A] rounded-[60px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden border border-white/5 group">
              {/* Effet de scan lumineux qui passe sur l'image */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

              {/* Logo KM en grand (Arrière-plan discret) */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] scale-125">
                <Image
                  src="/logo-km.png"
                  alt=""
                  width={600}
                  height={600}
                  className="grayscale"
                />
              </div>

              {/* Contenu Central : Ton Logo Officiel */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12">
                <div className="relative w-48 h-48 mb-6 group-hover:scale-110 transition-transform duration-700">
                  <Image
                    src="/logo-km.png"
                    alt="KM Agency Branding"
                    fill
                    className="object-contain drop-shadow-[0_0_35px_rgba(0,122,255,0.4)]"
                  />
                </div>
                <div className="h-[1px] w-12 bg-[#007AFF] mb-4"></div>
                <span className="text-white/40 font-bold uppercase tracking-[0.5em] text-[10px]">
                  Premium Agency
                </span>
              </div>

              {/* Badge flottant interactif */}
              <div className="absolute top-10 right-[-20px] bg-white text-[#0F172A] px-6 py-4 rounded-2xl shadow-2xl rotate-12 flex items-center gap-3 border border-slate-100">
                <MousePointer2
                  size={20}
                  className="text-[#007AFF] fill-[#007AFF]/20"
                />
                <div className="flex flex-col">
                  <span className="font-black text-xs">UX/UI Design</span>
                  <span className="text-[9px] font-bold text-slate-400">
                    Expertise 2026
                  </span>
                </div>
              </div>
            </div>

            {/* Éléments décoratifs extérieurs */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#007AFF] rounded-[30px] -z-10 rotate-12 opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
