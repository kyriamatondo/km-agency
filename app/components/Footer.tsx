"use client";
import Link from "next/link";
import { Facebook, Linkedin, MessageCircle, ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="bg-[#0F172A] text-white pt-24 pb-12 overflow-hidden relative"
    >
      {/* Effet de lueur bleue en arrière-plan */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#007AFF]/5 blur-[120px] rounded-full -z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 mb-20">
          {/* Colonne Gauche : Identité */}
          <div className="space-y-8">
            <h2 className="text-4xl font-black tracking-tighter">
              KM<span className="text-[#007AFF]">AGENCY.</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-md leading-relaxed">
              Expertise créative et solutions digitales de pointe. Nous donnons
              vie à vos projets avec passion et précision.
            </p>

            {/* Logos des Réseaux Sociaux */}
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#1877F2] hover:border-[#1877F2] transition-all duration-300 group"
              >
                <Facebook
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all duration-300 group"
              >
                <Linkedin
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
              </a>
              <a
                href="https://wa.me/243973354909"
                target="_blank"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#25D366] hover:border-[#25D366] transition-all duration-300 group"
              >
                <MessageCircle
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
              </a>
            </div>
          </div>

          {/* Colonne Droite : Liens & Contact */}
          <div className="grid grid-cols-2 gap-10">
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-[#007AFF] mb-8">
                Navigation
              </h4>
              <ul className="space-y-4">
                {["Accueil", "Services", "About", "Contact"].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item === "Accueil" ? "" : item.toLowerCase()}`}
                      className="text-slate-400 hover:text-white flex items-center gap-2 group transition-colors"
                    >
                      {item}
                      <ArrowUpRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-all -translate-y-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-[#007AFF] mb-8">
                Contact Direct
              </h4>
              <ul className="space-y-4 text-slate-400">
                <li className="hover:text-white transition-colors cursor-pointer">
                  +243 973 354 909
                </li>
                <li className="hover:text-white transition-colors cursor-pointer">
                  krmatondo@gmail.com
                </li>
                <li className="text-sm italic">Kinshasa, RDC</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Barre de Copyright */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
            © 2026 KM Agency — Excellence Digitale
          </p>
          <div className="flex gap-8">
            <span className="text-slate-600 text-[10px] uppercase font-bold hover:text-white cursor-pointer transition-colors">
              Politique de confidentialité
            </span>
            <span className="text-slate-600 text-[10px] uppercase font-bold hover:text-white cursor-pointer transition-colors">
              Mentions Légales
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
