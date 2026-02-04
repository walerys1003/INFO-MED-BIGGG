import { ArrowRight, Mail, Globe, Shield, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="relative bg-slate-950 text-white pt-24 pb-12 overflow-hidden mt-20 font-sans border-t border-slate-900">
       {/* Background - Clean, Professional, No "Kitsch" */}
       <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Subtle noise texture for material feel */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwMDAiLz4KPC9zdmc+')]"></div>
          
          {/* Very subtle brand gradient at top - Rose tones matching Hero */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-rose-900/10 rounded-full blur-[120px] opacity-40 mix-blend-screen"></div>
       </div>

       <div className="container mx-auto px-6 relative z-10">
         
         {/* Top Section: Brand & Newsletter */}
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-start">
            {/* Brand Identity - Aligned with Hero style */}
            <div className="lg:col-span-5 flex flex-col gap-8">
               <div className="flex flex-col">
                  {/* Logo Mark */}
                  <div className="flex items-center gap-3 mb-6">
                     <div className="relative">
                        <div className="absolute inset-0 bg-rose-500 blur-lg opacity-20 rounded-full"></div>
                        <div className="relative bg-gradient-to-br from-rose-900 via-rose-800 to-rose-950 text-white px-3.5 py-1.5 font-black text-xl tracking-tighter uppercase rounded-lg shadow-lg border border-white/10">
                           TVM
                        </div>
                     </div>
                     <div className="flex flex-col -space-y-1">
                        <span className="text-white font-black text-2xl tracking-tighter leading-none">
                           24
                        </span>
                        <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate-400">
                           Medical
                        </span>
                     </div>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-serif font-medium tracking-tight text-white leading-tight mb-4">
                    Medycyna oparta na <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-rose-200">wiedzy i zaufaniu.</span>
                  </h2>
                  
                  <p className="text-slate-400 text-base leading-relaxed max-w-md">
                    Codzienna dawka rzetelnej nauki dla profesjonalistów.
                    Łączymy standardy medyczne z technologiczną innowacją.
                  </p>
               </div>
            </div>

            {/* Spacer */}
            <div className="lg:col-span-2 hidden lg:block"></div>

            {/* Newsletter - Clean Card Style matching NewsCard */}
            <div className="lg:col-span-5 w-full">
               <div className="bg-white/[0.03] border border-white/10 p-8 rounded-3xl backdrop-blur-sm relative overflow-hidden">
                  <div className="flex items-center gap-3 mb-4">
                     <div className="p-2 bg-rose-500/10 rounded-full">
                        <Mail className="w-5 h-5 text-rose-500" />
                     </div>
                     <h3 className="text-lg font-bold text-white">Newsletter Lekarski</h3>
                  </div>
                  
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                    Dołącz do 20,000 lekarzy. Przegląd prasy codziennie o 7:00.
                  </p>
                  
                  <form className="flex flex-col gap-3">
                    <div className="flex gap-2">
                       <input 
                         type="email" 
                         placeholder="E-mail służbowy" 
                         className="flex-1 bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/20 transition-all font-medium text-sm"
                       />
                       <button type="button" className="bg-white text-slate-950 px-6 py-3 rounded-xl font-bold text-sm hover:bg-rose-50 transition-colors flex items-center gap-2 shadow-lg shadow-white/5">
                         OK
                       </button>
                    </div>
                    <div className="flex items-start gap-2 mt-1">
                       <CheckCircle2 className="w-3 h-3 text-rose-500 mt-0.5 shrink-0" />
                       <p className="text-[10px] text-slate-500 leading-tight">
                          Zgadzam się na przetwarzanie danych. <a href="#" className="text-slate-400 underline hover:text-white transition-colors">Polityka prywatności</a>.
                       </p>
                    </div>
                  </form>
               </div>
            </div>
         </div>

         <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-16"></div>

         {/* Navigation Links - Clean Typography Grid */}
         <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mb-20">
            {/* Column 1 */}
            <div className="flex flex-col gap-6">
               <h4 className="text-xs font-bold uppercase tracking-widest text-white border-b border-rose-900/30 pb-2 w-fit">
                  Produkt
               </h4>
               <ul className="flex flex-col gap-3">
                  {['Specjalizacje', 'Platforma wiedzy', 'Cennik', 'API Integracje', 'Dokumentacja'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-rose-400 transition-colors text-sm font-medium flex items-center group">
                        <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-rose-500 mr-2 transition-colors"></span>
                        {item}
                      </a>
                    </li>
                  ))}
               </ul>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-6">
               <h4 className="text-xs font-bold uppercase tracking-widest text-white border-b border-rose-900/30 pb-2 w-fit">
                  Dla Lekarzy
               </h4>
               <ul className="flex flex-col gap-3">
                  {['Baza Wiedzy', 'Standardy 2026', 'Kalkulatory', 'Webinary Live', 'Szkolenia'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-rose-400 transition-colors text-sm font-medium flex items-center group">
                        <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-rose-500 mr-2 transition-colors"></span>
                        {item}
                      </a>
                    </li>
                  ))}
               </ul>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-6">
               <h4 className="text-xs font-bold uppercase tracking-widest text-white border-b border-rose-900/30 pb-2 w-fit">
                  Wydawnictwo
               </h4>
               <ul className="flex flex-col gap-3">
                  {['O nas', 'Redakcja', 'Reklama', 'Współpraca', 'Kontakt'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-rose-400 transition-colors text-sm font-medium flex items-center group">
                        <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-rose-500 mr-2 transition-colors"></span>
                        {item}
                      </a>
                    </li>
                  ))}
               </ul>
            </div>

            {/* Column 4 */}
            <div className="flex flex-col gap-6">
               <h4 className="text-xs font-bold uppercase tracking-widest text-white border-b border-rose-900/30 pb-2 w-fit">
                  Prawne
               </h4>
               <ul className="flex flex-col gap-3">
                  {['Regulamin', 'Polityka prywatności', 'Cookies', 'RODO', 'Zgłoszenia'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-rose-400 transition-colors text-sm font-medium flex items-center group">
                        <span className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-rose-500 mr-2 transition-colors"></span>
                        {item}
                      </a>
                    </li>
                  ))}
               </ul>
            </div>
         </div>
         
         {/* Bottom Bar */}
         <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500">
            <div className="flex items-center gap-2 text-xs font-medium">
               <span>© 2026 TVM24 Group.</span>
               <span className="hidden md:inline text-slate-700">|</span>
               <span className="hidden md:inline">Wszelkie prawa zastrzeżone.</span>
            </div>
            
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider font-bold text-slate-600">
                  <Shield className="w-3 h-3 text-emerald-500" />
                  Secured by SSL
               </div>
               <div className="flex gap-4">
                  <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-white transition-colors">
                     <Globe className="w-4 h-4" />
                  </a>
               </div>
            </div>
         </div>
       </div>
    </footer>
  );
}