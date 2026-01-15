"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed w-full top-0 z-[100] px-6 py-8 flex justify-center">
      <div
        className={`flex items-center justify-between transition-all duration-700 rounded-[24px] border ${
          isScrolled
            ? "w-full max-w-4xl bg-white/70 backdrop-blur-2xl shadow-[0_20px_40px_rgba(0,0,0,0.05)] border-white/40 px-8 py-3"
            : "w-full max-w-7xl bg-transparent border-transparent px-6 py-4"
        }`}
      >
        {/* LOGO : Design épuré */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 transition-transform duration-500 group-hover:rotate-[360deg]">
            <Image
              src="/logo-km.png"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-[900] tracking-tighter text-[#0F172A] leading-none">
              KM<span className="text-[#007AFF]">AGENCY</span>
            </span>
            <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-[#007AFF] leading-none mt-1">
              Creative Studio
            </span>
          </div>
        </Link>

        {/* NAVIGATION : Effet de soulignement magnétique */}
        <div className="hidden md:flex items-center gap-1">
          {[
            { name: "Accueil", href: "/" },
            { name: "Services", href: "/services" },
            { name: "Projets", href: "/portfolio" },
            { name: "Contact", href: "#footer" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="relative px-6 py-2 text-[11px] font-[800] uppercase tracking-widest text-[#0F172A]/70 hover:text-[#007AFF] transition-all group"
            >
              <span className="relative z-10">{item.name}</span>
              {/* Bulle de fond au survol */}
              <span className="absolute inset-0 bg-[#007AFF]/5 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-300"></span>
              {/* Point lumineux sous le lien */}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#007AFF] rounded-full opacity-0 group-hover:opacity-100 transition-all"></span>
            </Link>
          ))}
        </div>

        {/* INDICATEUR D'ÉTAT (Petit plus attirant) */}
        <div className="hidden md:flex items-center gap-4">
          <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black text-[#0F172A] uppercase">
              RD Congo
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#25D366] rounded-full animate-pulse"></span>
              <span className="text-[9px] font-bold text-slate-400 uppercase">
                Online
              </span>
            </div>
          </div>
        </div>

        {/* Menu Mobile */}
        <button className="md:hidden w-10 h-10 flex items-center justify-center bg-[#0F172A] text-white rounded-xl">
          <Menu size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
