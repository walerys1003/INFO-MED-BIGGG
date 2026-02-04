import { Link } from "wouter";
import { specializations } from "@/lib/data";
import { Menu, Search, User, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 flex flex-col w-full transition-all duration-300",
      isScrolled ? "bg-white/90 backdrop-blur-lg shadow-sm border-b border-gray-100" : "bg-white border-b border-transparent"
    )}>
      {/* Top Bar: Brand & Utilities */}
      <div className={cn("transition-all duration-300", isScrolled ? "py-2" : "py-4")}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-[--color-text-primary] hover:bg-gray-100 rounded-full transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-br from-[--color-brand-primary] to-[--color-brand-dark] text-white px-3 py-1.5 font-black text-xl md:text-2xl tracking-tighter uppercase rounded-sm shadow-lg shadow-red-500/20 transform group-hover:scale-105 transition-transform duration-300">
                TVM
              </div>
              <div className="text-[--color-text-primary] font-black text-xl md:text-2xl tracking-tighter group-hover:text-[--color-brand-primary] transition-colors">
                24
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[--color-text-secondary]">
             <span className="flex items-center gap-2 text-[--color-text-tertiary] text-xs uppercase tracking-wider font-semibold">
               <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
               Aktualizacja: 14:03
             </span>
             <div className="h-4 w-[1px] bg-gray-200"></div>
             <nav className="flex items-center gap-6">
               {["Konferencje", "Baza Leków", "Praca"].map((item) => (
                 <a key={item} href="#" className="relative group text-[--color-text-secondary] hover:text-[--color-brand-primary] transition-colors py-1">
                   {item}
                   <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[--color-brand-primary] transition-all duration-300 group-hover:w-full"></span>
                 </a>
               ))}
             </nav>
          </div>

          <div className="flex items-center gap-3">
             <button className="p-2.5 hover:bg-gray-100 text-[--color-text-secondary] rounded-full transition-all duration-300 hover:shadow-inner">
               <Search className="w-5 h-5" />
             </button>
             <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 active:scale-95 uppercase tracking-wide">
               <User className="w-3 h-3" />
               Strefa Lekarza
             </button>
          </div>
        </div>
      </div>

      {/* Main Navigation - Horizontal Scroll on Mobile */}
      <div className={cn(
        "border-b border-gray-100 transition-all duration-300 bg-white/50 backdrop-blur-sm",
        isScrolled ? "h-0 opacity-0 overflow-hidden py-0 border-0" : "h-auto py-3 opacity-100"
      )}>
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 overflow-x-auto no-scrollbar mask-fade-right pb-1">
            <Link href="/" className="shrink-0 px-4 py-1.5 text-[11px] md:text-xs font-bold text-white bg-slate-900 uppercase tracking-wider rounded-full shadow-md">
              Home
            </Link>
            {specializations.map((spec) => (
              <a
                key={spec.id}
                href={`#${spec.slug}`}
                className="shrink-0 px-4 py-1.5 text-[11px] md:text-xs font-bold text-[--color-text-secondary] uppercase tracking-wider hover:text-[--color-brand-primary] hover:bg-red-50 rounded-full transition-all whitespace-nowrap border border-transparent hover:border-red-100"
              >
                {spec.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10 relative overflow-hidden">
       {/* Background Decoration */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[--color-brand-primary] opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
       
       <div className="container mx-auto px-4 relative z-10">
         <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
            <div className="col-span-1 md:col-span-1">
               <div className="flex items-center gap-2 mb-8">
                  <div className="bg-white text-slate-900 px-3 py-1.5 font-black text-xl tracking-tighter uppercase rounded-sm">
                    TVM
                  </div>
                  <div className="text-white font-black text-xl tracking-tighter">
                    24
                  </div>
               </div>
               <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-xs">
                 Największy portal medyczny w Polsce. Codzienna dawka rzetelnej wiedzy dla lekarzy, farmaceutów i menedżerów ochrony zdrowia.
               </p>
               <div className="text-xs text-slate-500 font-medium">
                 © 2026 TVM24 Group. Wszelkie prawa zastrzeżone.
               </div>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-white uppercase tracking-wider mb-6 text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[--color-brand-primary]"></span>
                Dla Lekarzy
              </h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 hover:translate-x-1 duration-200">Baza Wiedzy</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 hover:translate-x-1 duration-200">Standardy 2026</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 hover:translate-x-1 duration-200">Kalkulatory Medyczne</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 hover:translate-x-1 duration-200">Webinary</a></li>
              </ul>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-white uppercase tracking-wider mb-6 text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[--color-brand-primary]"></span>
                Wydawnictwo
              </h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 hover:translate-x-1 duration-200">O nas</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 hover:translate-x-1 duration-200">Redakcja</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 hover:translate-x-1 duration-200">Reklama</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 hover:translate-x-1 duration-200">Kontakt</a></li>
              </ul>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-white uppercase tracking-wider mb-6 text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[--color-brand-primary]"></span>
                Newsletter
              </h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Bądź na bieżąco z najważniejszymi doniesieniami. Przegląd prasy medycznej codziennie o 7:00.
              </p>
              <div className="flex gap-2 p-1 bg-white/5 rounded-lg border border-white/10">
                <input 
                  type="email" 
                  placeholder="Twój e-mail" 
                  className="bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500 w-full focus:outline-none"
                />
                <button className="bg-[--color-brand-primary] text-white px-4 py-2 text-xs font-bold uppercase rounded hover:bg-[--color-brand-light] transition-colors shadow-lg shadow-red-900/20">
                  OK
                </button>
              </div>
            </div>
         </div>
       </div>
    </footer>
  );
}
