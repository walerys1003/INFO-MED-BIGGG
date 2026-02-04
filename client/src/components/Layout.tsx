import { Link } from "wouter";
import { specializations } from "@/lib/data";
import { Menu, Search, User, ChevronDown } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="flex flex-col w-full border-b border-[--color-border-default]">
      {/* Top Bar: Brand & Utilities */}
      <div className="bg-white border-b border-[--color-border-light] py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-[--color-text-primary]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="flex items-center gap-0.5 group">
              <div className="bg-[--color-brand-primary] text-white px-2 py-1 font-black text-2xl tracking-tighter uppercase transform -skew-x-6">
                TVM
              </div>
              <div className="text-[--color-brand-primary] font-black text-2xl tracking-tighter">
                24
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-[--color-text-secondary]">
             <span className="flex items-center gap-2 text-[--color-text-tertiary] text-xs uppercase tracking-wider">
               <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
               Aktualizacja: 14:03
             </span>
             <div className="h-4 w-[1px] bg-[--color-border-default]"></div>
             <a href="#" className="hover:text-[--color-brand-primary]">Konferencje</a>
             <a href="#" className="hover:text-[--color-brand-primary]">Baza Leków</a>
             <a href="#" className="hover:text-[--color-brand-primary]">Praca</a>
          </div>

          <div className="flex items-center gap-3">
             <button className="p-2 hover:bg-[--color-surface-light] rounded-full transition-colors">
               <Search className="w-5 h-5 text-[--color-text-secondary]" />
             </button>
             <button className="flex items-center gap-2 px-3 py-1.5 border border-[--color-border-default] rounded-full text-xs font-bold text-[--color-text-primary] hover:bg-[--color-surface-light] transition-colors uppercase tracking-wide">
               <User className="w-3 h-3" />
               Strefa Lekarza
             </button>
          </div>
        </div>
      </div>

      {/* Main Navigation - Horizontal Scroll on Mobile */}
      <div className="bg-[--color-surface-white] border-b border-[--color-border-light] shadow-sm relative z-10">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2 md:py-3 mask-fade-right">
            <Link href="/" className="shrink-0 px-3 py-1 text-[11px] md:text-xs font-bold text-white bg-[--color-brand-primary] uppercase tracking-wider rounded-sm">
              Home
            </Link>
            {specializations.map((spec) => (
              <a
                key={spec.id}
                href={`#${spec.slug}`}
                className="shrink-0 px-3 py-1 text-[11px] md:text-xs font-bold text-[--color-text-secondary] uppercase tracking-wider hover:text-[--color-brand-primary] hover:bg-[--color-brand-subtle] rounded-sm transition-all whitespace-nowrap"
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
    <footer className="bg-[--color-text-primary] text-white pt-16 pb-8 border-t-4 border-[--color-brand-primary]">
       <div className="container mx-auto px-4">
         <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
               <div className="flex items-center gap-0.5 mb-6">
                  <div className="bg-white text-[--color-text-primary] px-2 py-1 font-black text-xl tracking-tighter uppercase transform -skew-x-6">
                    TVM
                  </div>
                  <div className="text-white font-black text-xl tracking-tighter">
                    24
                  </div>
               </div>
               <p className="text-[--color-text-muted] text-sm leading-relaxed mb-6">
                 Największy portal medyczny w Polsce. Codzienna dawka rzetelnej wiedzy dla lekarzy, farmaceutów i menedżerów ochrony zdrowia.
               </p>
               <div className="text-xs text-[--color-text-muted] opacity-60">
                 © 2026 TVM24 Group. Wszelkie prawa zastrzeżone.
               </div>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-white uppercase tracking-wider mb-4 text-sm">Dla Lekarzy</h4>
              <ul className="space-y-2 text-sm text-[--color-text-muted]">
                <li><a href="#" className="hover:text-white transition-colors">Baza Wiedzy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Standardy 2026</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kalkulatory Medyczne</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Webinary</a></li>
              </ul>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-white uppercase tracking-wider mb-4 text-sm">Wydawnictwo</h4>
              <ul className="space-y-2 text-sm text-[--color-text-muted]">
                <li><a href="#" className="hover:text-white transition-colors">O nas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Redakcja</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Reklama</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kontakt</a></li>
              </ul>
            </div>
            
            <div className="col-span-1">
              <h4 className="font-bold text-white uppercase tracking-wider mb-4 text-sm">Newsletter</h4>
              <p className="text-xs text-[--color-text-muted] mb-4">
                Bądź na bieżąco z najważniejszymi doniesieniami.
              </p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Twój e-mail" 
                  className="bg-white/10 border border-white/20 px-3 py-2 text-sm text-white placeholder:text-white/40 w-full focus:outline-none focus:border-white"
                />
                <button className="bg-[--color-brand-primary] text-white px-4 py-2 text-xs font-bold uppercase hover:bg-[--color-brand-light] transition-colors">
                  OK
                </button>
              </div>
            </div>
         </div>
       </div>
    </footer>
  );
}
