"use client";
import { MessageSquare, Mail, ArrowRight, Zap, Clock } from "lucide-react";
import Image from "next/image";

const ContactSection = () => {
  return (
    <section id="contact-section" className="py-24 px-6 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        {/* En-tête de section */}
        <div className="mb-16 text-center lg:text-left">
          <h2 className="text-[#007AFF] font-black uppercase tracking-[0.3em] text-sm mb-4">
            Prêt pour la suite ?
          </h2>
          <p className="text-4xl md:text-6xl font-[950] text-[#0F172A] leading-tight tracking-tighter">
            Lançons votre <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007AFF] to-blue-500 underline decoration-blue-200 underline-offset-8">
              Prochain Projet.
            </span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* CARTE 1 : WHATSAPP (L'action principale) */}
          <div className="lg:col-span-2 relative group overflow-hidden bg-[#0F172A] rounded-[40px] p-10 flex flex-col justify-between min-h-[400px] transition-all hover:shadow-2xl hover:shadow-blue-500/10">
            {/* Décoration de fond */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#007AFF]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-[#007AFF]/20 transition-colors"></div>

            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10">
                <MessageSquare className="text-[#007AFF]" size={32} />
              </div>
              <h3 className="text-3xl font-black text-white mb-4">
                Discussion instantanée
              </h3>
              <p className="text-slate-400 text-lg max-w-sm mb-8">
                Besoin d'une réponse rapide ? Discutez directement avec notre
                équipe créative sur WhatsApp.
              </p>
            </div>

            <a
              href="https://wa.me/243973354909?text=Bonjour%20KM%20Agency,%20j'aimerais%20démarrer%20un%20projet%20avec%20vous."
              target="_blank"
              className="relative z-10 w-fit flex items-center gap-4 bg-[#25D366] text-white px-10 py-5 rounded-2xl font-black hover:scale-105 transition-transform shadow-xl shadow-green-500/20"
            >
              CONTACTER VIA WHATSAPP
              <ArrowRight size={20} />
            </a>
          </div>

          {/* CARTE 2 : INFO & DISPONIBILITÉ */}
          <div className="space-y-8">
            {/* Sous-carte Email */}
            <div className="bg-white border border-slate-200 rounded-[40px] p-8 hover:border-[#007AFF]/30 transition-colors group">
              <Mail
                className="text-[#007AFF] mb-6 group-hover:scale-110 transition-transform"
                size={28}
              />
              <h4 className="text-xl font-black text-[#0F172A] mb-2">
                Par Email
              </h4>
              <p className="text-slate-500 text-sm font-medium mb-4">
                krmatondo@gmail.com
              </p>
              <div className="h-1 w-12 bg-[#007AFF]/20 rounded-full group-hover:w-full transition-all duration-500"></div>
            </div>

            {/* Sous-carte Status */}
            <div className="bg-[#007AFF] rounded-[40px] p-8 text-white relative overflow-hidden">
              <Zap className="absolute top-[-20px] right-[-20px] w-32 h-32 opacity-10 rotate-12" />
              <div className="flex items-center gap-3 mb-6 bg-white/10 w-fit px-4 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse"></div>
                <span className="text-[10px] font-black uppercase tracking-widest">
                  Disponible
                </span>
              </div>
              <h4 className="text-xl font-black mb-2">Planning Ouvert</h4>
              <p className="text-white/80 text-sm font-medium">
                Nous acceptons de nouveaux projets pour le mois de{" "}
                <span className="font-black uppercase">
                  {new Date().toLocaleString("default", { month: "long" })}
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
