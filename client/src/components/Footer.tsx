export function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 relative overflow-hidden mt-20 border-t border-slate-900">
       <div className="container mx-auto px-4 relative z-10">
         <div className="flex flex-col md:flex-row justify-between items-start gap-12 lg:gap-24 mb-20">
            {/* Logo Column */}
            <div className="flex flex-col gap-1 shrink-0">
               <div className="flex flex-col leading-none mb-4">
                  <div className="bg-white text-slate-950 px-3 py-1 font-black text-xl tracking-tighter uppercase w-fit mb-1">
                    [LOGO]
                  </div>
                  <div className="text-white font-black text-2xl tracking-tight leading-none uppercase">
                    INFO MED
                  </div>
               </div>
            </div>
            
            {/* Links Grid */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
               {/* Column 1: Produkt */}
               <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                     <h4 className="font-bold text-white text-sm">Produkt</h4>
                     <div className="h-px w-full bg-slate-800"></div>
                  </div>
                  <ul className="flex flex-col gap-3 text-sm text-slate-400 font-medium">
                     <li><a href="#" className="hover:text-white transition-colors">Specjalizacje</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Platforma wiedzy medycznej</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Cennik</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Dokumentacja</a></li>
                  </ul>
               </div>

               {/* Column 2: Dla Lekarzy */}
               <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                     <h4 className="font-bold text-white text-sm">Dla Lekarzy</h4>
                     <div className="h-px w-full bg-slate-800"></div>
                  </div>
                  <ul className="flex flex-col gap-3 text-sm text-slate-400 font-medium">
                     <li><a href="#" className="hover:text-white transition-colors">Baza Wiedzy</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Standardy 2026</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Kalkulatory Medyczne</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Webinary</a></li>
                  </ul>
               </div>

               {/* Column 3: Wydawnictwo */}
               <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                     <h4 className="font-bold text-white text-sm">Wydawnictwo</h4>
                     <div className="h-px w-full bg-slate-800"></div>
                  </div>
                  <ul className="flex flex-col gap-3 text-sm text-slate-400 font-medium">
                     <li><a href="#" className="hover:text-white transition-colors">O nas</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Redakcja</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Reklama</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Kontakt</a></li>
                  </ul>
               </div>

               {/* Column 4: Prawne */}
               <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                     <h4 className="font-bold text-white text-sm">Prawne</h4>
                     <div className="h-px w-full bg-slate-800"></div>
                  </div>
                  <ul className="flex flex-col gap-3 text-sm text-slate-400 font-medium">
                     <li><a href="#" className="hover:text-white transition-colors">Regulamin</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Polityka pryw.</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">RODO</a></li>
                  </ul>
               </div>
            </div>
         </div>
         
         {/* Bottom Bar */}
         <div className="flex flex-col gap-8">
            <div className="h-px w-full bg-slate-800"></div>
            <div className="text-xs text-slate-500 font-medium">
               © 2026 INFO MED. Wszelkie prawa zastrzeżone.
            </div>
         </div>
       </div>
    </footer>
  );
}