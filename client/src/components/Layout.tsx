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
      "fixed top-0 left-0 right-0 z-50 flex flex-col w-full transition-all duration-500 will-change-transform",
      isScrolled 
        ? "bg-white/70 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.03)] border-b border-white/40 supports-[backdrop-filter]:bg-white/60" 
        : "bg-transparent border-b border-transparent"
    )}>
      {/* Top Bar: Brand & Utilities */}
      <div className={cn("transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]", isScrolled ? "py-2" : "py-5")}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button className="md:hidden p-2 text-[--color-text-primary] hover:bg-slate-100/50 rounded-full transition-colors backdrop-blur-sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="flex items-center gap-3 group relative">
              <div className="relative z-10">
                <div className="absolute inset-0 bg-rose-500 blur-2xl opacity-20 rounded-full group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-rose-900 via-rose-800 to-rose-950 text-white px-3.5 py-1.5 font-black text-xl md:text-2xl tracking-tighter uppercase rounded-lg shadow-[0_2px_15px_-3px_rgba(225,29,72,0.4)] transform group-hover:scale-105 transition-transform duration-300 flex items-center justify-center border border-white/10 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  TVM
                </div>
              </div>
              <div className="flex flex-col -space-y-1 relative z-10">
                <span className="text-slate-900 font-black text-xl md:text-2xl tracking-tighter group-hover:text-rose-800 transition-colors drop-shadow-sm">
                  24
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate-500 hidden md:block group-hover:text-rose-600 transition-colors">
                  Medical
                </span>
              </div>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-10 text-sm font-medium text-[--color-text-secondary]">
             <span className="flex items-center gap-2.5 text-slate-600 text-[11px] uppercase tracking-wider font-bold bg-white/50 backdrop-blur-sm px-4 py-1.5 rounded-full border border-slate-200/50 shadow-sm transition-all hover:bg-white hover:shadow-md cursor-help group">
               <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                </span>
               <span className="group-hover:text-slate-900 transition-colors">Aktualizacja: 14:03</span>
             </span>
             
             <nav className="flex items-center gap-8">
               {["Konferencje", "Baza Leków", "Kariera", "Edukacja"].map((item) => (
                 <a key={item} href="#" className="relative group text-slate-600 hover:text-slate-900 transition-colors py-2 text-xs font-bold uppercase tracking-wide">
                   {item}
                   <span className="absolute bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-rose-600 to-rose-400 transition-all duration-300 group-hover:w-full rounded-full opacity-0 group-hover:opacity-100"></span>
                 </a>
               ))}
             </nav>
          </div>

          <div className="flex items-center gap-3">
             <button className="relative p-2.5 hover:bg-white text-slate-500 hover:text-slate-900 rounded-full transition-all duration-300 hover:shadow-md border border-transparent hover:border-slate-100 group">
               <Bell className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
               <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-600 rounded-full border-2 border-white ring-2 ring-transparent group-hover:ring-rose-100 transition-all"></span>
             </button>
             <button className="p-2.5 hover:bg-white text-slate-500 hover:text-slate-900 rounded-full transition-all duration-300 hover:shadow-md border border-transparent hover:border-slate-100">
               <Search className="w-5 h-5" />
             </button>
             <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-full text-xs font-bold hover:bg-slate-800 transition-all shadow-[0_4px_14px_0_rgba(15,23,42,0.39)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.23)] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 uppercase tracking-wide border border-slate-800 ml-2 group overflow-hidden relative">
               <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></span>
               <User className="w-3.5 h-3.5" />
               Strefa Lekarza
             </button>
          </div>
        </div>
      </div>

      {/* Main Navigation - Horizontal Scroll on Mobile */}
      <div className={cn(
        "border-b border-slate-100/50 transition-all duration-500 bg-white/40 backdrop-blur-xl supports-[backdrop-filter]:bg-white/30",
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
