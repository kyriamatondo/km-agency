"use client";
import React from "react";
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Services from "@/app/services/page";
import Footer from "@/app/components/Footer";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ContactSection from "./components/ContactSection";
import Portfolio from "./components/Portfolio";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#F8FAFC] selection:bg-[#007AFF] selection:text-white">
      {/* Navigation */}
      <Navbar />

      <main>
        {/* Hero avec logo-km.png intégré */}
        <Hero />

        {/* Grille des services */}
        <Services />
        <Portfolio />

        {/* Section de réassurance / Call to Action */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-6xl mx-auto bg-[#0F172A] rounded-[50px] p-16 relative overflow-hidden">
            {/* Décoration de lumière bleue */}
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#007AFF]/20 rounded-full blur-[120px]"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"></div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-[1.1] tracking-tighter">
                Prêt à transformer <br />{" "}
                <span className="text-[#007AFF]">
                  votre présence digitale ?
                </span>
              </h2>
              <p className="text-slate-400 mb-12 max-w-xl text-lg leading-relaxed">
                Rejoignez les entreprises qui nous font confiance pour leur
                identité visuelle et leurs solutions web.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <a
                  href="https://wa.me/243973354909"
                  className="bg-[#007AFF] text-white px-10 py-5 rounded-2xl font-black hover:scale-105 transition-all shadow-xl shadow-blue-500/20"
                >
                  Démarrer maintenant
                </a>
                <button className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-2xl font-black hover:bg-white/10 transition-all">
                  Voir nos tarifs
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <WhatsAppButton />
      <ContactSection />
    </div>
  );
}
