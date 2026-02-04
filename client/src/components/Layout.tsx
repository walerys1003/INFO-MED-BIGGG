import { Link } from "wouter";
import { specializations } from "@/lib/data";
import { Menu, Search, User, Bell, ChevronDown } from "lucide-react";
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
      "fixed top-0 left-0 right-0 z-50 flex flex-col w-full transition-all duration-500",
      isScrolled 
        ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-white/20" 
        : "bg-white border-b border-transparent"
    )}>
      {/* Top Bar: Brand & Utilities */}
      <div className={cn("transition-all duration-500 ease-in-out", isScrolled ? "py-2" : "py-4")}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button className="md:hidden p-2 text-[--color-text-primary] hover:bg-slate-100 rounded-full transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative">
                <div className="absolute inset-0 bg-[--color-brand-primary] blur-lg opacity-20 rounded-full group-hover:opacity-30 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-[--color-brand-primary] to-[--color-brand-dark] text-white px-3.5 py-1.5 font-black text-xl md:text-2xl tracking-tighter uppercase rounded-lg shadow-lg shadow-rose-900/20 transform group-hover:scale-105 transition-transform duration-300 flex items-center justify-center border border-white/10">
                  TVM
                </div>
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-[--color-text-primary] font-black text-xl md:text-2xl tracking-tighter group-hover:text-[--color-brand-primary] transition-colors">
                  24
                </span>
                <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-[--color-text-tertiary] hidden md:block">
                  Medical
                </span>
              </div>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-[--color-text-secondary]">
             <span className="flex items-center gap-2.5 text-[--color-text-secondary] text-xs uppercase tracking-wider font-bold bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200/60 shadow-sm">
               <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
               Aktualizacja: 14:03
             </span>
             
             <nav className="flex items-center gap-8">
               {["Konferencje", "Baza Leków", "Kariera", "Edukacja"].map((item) => (
                 <a key={item} href="#" className="relative group text-[--color-text-secondary] hover:text-[--color-text-primary] transition-colors py-1 text-xs font-bold uppercase tracking-wide">
                   {item}
                   <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-[--color-brand-primary] transition-all duration-300 group-hover:w-1/2 group-hover:-translate-x-1/2 rounded-full opacity-0 group-hover:opacity-100"></span>
                 </a>
               ))}
             </nav>
          </div>

          <div className="flex items-center gap-3">
             <button className="relative p-2.5 hover:bg-slate-50 text-[--color-text-secondary] hover:text-[--color-text-primary] rounded-full transition-all duration-300">
               <Bell className="w-5 h-5" />
               <span className="absolute top-2 right-2.5 w-2 h-2 bg-[--color-brand-primary] rounded-full border border-white"></span>
             </button>
             <button className="p-2.5 hover:bg-slate-50 text-[--color-text-secondary] hover:text-[--color-text-primary] rounded-full transition-all duration-300">
               <Search className="w-5 h-5" />
             </button>
             <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-full text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 hover:shadow-slate-900/25 active:scale-95 uppercase tracking-wide border border-white/10 ml-2">
               <User className="w-3.5 h-3.5" />
               Strefa Lekarza
             </button>
          </div>
        </div>
      </div>

      {/* Main Navigation - Horizontal Scroll on Mobile */}
      <div className={cn(
        "border-b border-slate-100 transition-all duration-500 bg-white/60 backdrop-blur-md",
        isScrolled ? "h-0 opacity-0 overflow-hidden py-0 border-0" : "h-auto py-3 opacity-100"
      )}>
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-3 overflow-x-auto no-scrollbar mask-fade-right pb-1">
            <Link href="/" className="shrink-0 px-4 py-1.5 text-[11px] md:text-xs font-bold text-white bg-slate-900 uppercase tracking-wider rounded-full shadow-md hover:bg-slate-800 transition-colors">
              Home
            </Link>
            {specializations.map((spec) => (
              <a
                key={spec.id}
                href={`#${spec.slug}`}
                className="group shrink-0 px-4 py-1.5 text-[11px] md:text-xs font-bold text-[--color-text-secondary] uppercase tracking-wider hover:text-[--color-brand-primary] bg-white hover:bg-white rounded-full transition-all whitespace-nowrap border border-slate-200 hover:border-[--color-brand-primary] hover:shadow-md shadow-sm"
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
    <footer className="bg-slate-950 text-white pt-24 pb-12 relative overflow-hidden mt-20">
       {/* Background Decoration */}
       <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[--color-brand-primary] opacity-[0.03] rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/2 pointer-events-none"></div>
       <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900 opacity-[0.03] rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
       
       <div className="container mx-auto px-4 relative z-10">
         <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-1">
               <div className="flex items-center gap-3 mb-8">
                  <div className="bg-white text-slate-950 px-3 py-1.5 font-black text-xl tracking-tighter uppercase rounded-lg shadow-glow">
                    TVM
                  </div>
                  <div className="text-white font-black text-xl tracking-tighter">
                    24
                  </div>
               </div>
               <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-xs font-medium">
                 Profesjonalna platforma wiedzy medycznej. 
                 Codzienna dawka rzetelnej nauki dla lekarzy, farmaceutów i menedżerów.
               </p>
               <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                 © 2026 TVM24 Group.
               </div>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-white uppercase tracking-wider mb-8 text-xs flex items-center gap-3 opacity-80">
                <span className="w-8 h-[1px] bg-slate-700"></span>
                Dla Lekarzy
              </h4>
              <ul className="space-y-4 text-sm text-slate-400 font-medium">
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-[--color-brand-primary] transition-colors"></span>Baza Wiedzy</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-[--color-brand-primary] transition-colors"></span>Standardy 2026</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-[--color-brand-primary] transition-colors"></span>Kalkulatory Medyczne</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-[--color-brand-primary] transition-colors"></span>Webinary</a></li>
              </ul>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-white uppercase tracking-wider mb-8 text-xs flex items-center gap-3 opacity-80">
                <span className="w-8 h-[1px] bg-slate-700"></span>
                Wydawnictwo
              </h4>
              <ul className="space-y-4 text-sm text-slate-400 font-medium">
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-[--color-brand-primary] transition-colors"></span>O nas</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-[--color-brand-primary] transition-colors"></span>Redakcja</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-[--color-brand-primary] transition-colors"></span>Reklama</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-1 h-1 bg-slate-600 rounded-full group-hover:bg-[--color-brand-primary] transition-colors"></span>Kontakt</a></li>
              </ul>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-white uppercase tracking-wider mb-8 text-xs flex items-center gap-3 opacity-80">
                <span className="w-8 h-[1px] bg-slate-700"></span>
                Newsletter
              </h4>
              <p className="text-xs text-slate-400 mb-6 leading-relaxed font-medium">
                Dołącz do 20,000 lekarzy. Przegląd prasy medycznej codziennie o 7:00.
              </p>
              <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10 focus-within:border-white/30 transition-colors">
                <input 
                  type="email" 
                  placeholder="Twój e-mail" 
                  className="bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500 w-full focus:outline-none font-medium"
                />
                <button className="bg-[--color-brand-primary] text-white px-5 py-2 text-xs font-bold uppercase rounded-lg hover:bg-[--color-brand-light] transition-colors shadow-lg shadow-rose-900/20">
                  OK
                </button>
              </div>
            </div>
         </div>
         
         <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-6 text-xs text-slate-500 font-medium">
               <a href="#" className="hover:text-white transition-colors">Polityka Prywatności</a>
               <a href="#" className="hover:text-white transition-colors">Regulamin</a>
               <a href="#" className="hover:text-white transition-colors">Zgody RODO</a>
            </div>
            <div className="flex gap-4">
               {/* Social Icons Placeholder */}
               <div className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer"></div>
               <div className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer"></div>
               <div className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer"></div>
            </div>
         </div>
       </div>
    </footer>
  );
}
