import { ArrowRight, Mail, Globe, Shield, Award } from "lucide-react";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="relative bg-[#020408] text-white pt-32 pb-12 overflow-hidden mt-24 font-sans">
       {/* Ambient Background Effects - 2026 Aesthetic */}
       <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[1000px] h-[1000px] bg-indigo-900/20 rounded-full blur-[120px] mix-blend-screen opacity-40 animate-pulse-slow"></div>
          <div className="absolute bottom-[-10%] left-[-20%] w-[1200px] h-[1200px] bg-blue-950/10 rounded-full blur-[150px] mix-blend-screen opacity-30"></div>
          {/* Subtle Grid Pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]"></div>
       </div>

       <div className="container mx-auto px-6 relative z-10">
         
         {/* Top Section: Brand & Newsletter - Bento Grid Style */}
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-24 items-end border-b border-white/5 pb-20">
            {/* Brand Identity */}
            <div className="lg:col-span-5 flex flex-col gap-6">
               <div className="flex flex-col leading-none">
                  <div className="flex items-center gap-3 mb-6">
                     <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_30px_-5px_rgba(59,130,246,0.5)]">
                        <span className="font-black text-xl italic text-white">I</span>
                     </div>
                     <span className="text-3xl font-black tracking-tighter uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50">
                        INFO MED
                     </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-serif font-medium tracking-tight text-white/90 leading-[1.1] mb-6">
                    Medycyna przyszłości <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 font-normal">zaczyna się tutaj.</span>
                  </h2>
               </div>
               <p className="text-slate-400 text-lg leading-relaxed max-w-md font-light">
                 Platforma wiedzy klasy premium dla liderów medycyny.
                 Łączymy rzetelną naukę z technologiczną innowacją.
               </p>
               
               <div className="flex items-center gap-6 mt-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 bg-white/5 px-4 py-2 rounded-full border border-white/5 backdrop-blur-md">
                    <Shield className="w-3 h-3 text-emerald-400" />
                    <span>ISO 27001 Certified</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 bg-white/5 px-4 py-2 rounded-full border border-white/5 backdrop-blur-md">
                    <Award className="w-3 h-3 text-amber-400" />
                    <span>Top Medical Brand '25</span>
                  </div>
               </div>
            </div>

            {/* Spacer */}
            <div className="lg:col-span-2 hidden lg:block"></div>

            {/* Newsletter - Glassmorphism Card */}
            <div className="lg:col-span-5 w-full">
               <div className="bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/10 p-8 rounded-3xl backdrop-blur-md shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity duration-700">
                     <Mail className="w-24 h-24 text-blue-500 -rotate-12 translate-x-4 -translate-y-4" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2 relative z-10">Dołącz do elity medycznej</h3>
                  <p className="text-slate-400 text-sm mb-6 relative z-10 font-light">
                    Codzienny raport o 7:00. Tylko sprawdzone fakty. Bez spamu.
                  </p>
                  
                  <form className="relative z-10 flex flex-col gap-3">
                    <div className="relative group/input">
                       <input 
                         type="email" 
                         placeholder="Twój profesjonalny adres e-mail" 
                         className="w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50 focus:bg-black/40 transition-all font-medium"
                       />
                       <button type="button" className="absolute right-2 top-2 bottom-2 bg-white text-black px-6 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-blue-50 transition-colors flex items-center gap-2 shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)]">
                         Zapisz
                         <ArrowRight className="w-3 h-3" />
                       </button>
                    </div>
                    <p className="text-[10px] text-slate-600 pl-2">
                       Klikając zapisz, akceptujesz <a href="#" className="underline hover:text-slate-400">Regulamin</a>.
                    </p>
                  </form>
               </div>
            </div>
         </div>

         {/* Navigation Links - 4 Columns Modern Grid */}
         <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16 mb-24">
            {/* Column 1 */}
            <div className="group">
               <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400 mb-8 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500 box-shadow-glow"></span>
                  Produkt
               </h4>
               <ul className="space-y-4">
                  {['Specjalizacje', 'Platforma wiedzy', 'Cennik', 'API Integracje', 'Dokumentacja'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-white transition-all duration-300 flex items-center gap-0 hover:gap-3 group-hover/link text-sm font-medium leading-relaxed hover:translate-x-1">
                        {item}
                      </a>
                    </li>
                  ))}
               </ul>
            </div>

            {/* Column 2 */}
            <div className="group">
               <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 mb-8 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Dla Lekarzy
               </h4>
               <ul className="space-y-4">
                  {['Baza Wiedzy', 'Standardy 2026', 'Kalkulatory', 'Webinary Live', 'Szkolenia'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-white transition-all duration-300 flex items-center gap-0 hover:gap-3 group-hover/link text-sm font-medium leading-relaxed hover:translate-x-1">
                        {item}
                      </a>
                    </li>
                  ))}
               </ul>
            </div>

            {/* Column 3 */}
            <div className="group">
               <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-purple-400 mb-8 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  Wydawnictwo
               </h4>
               <ul className="space-y-4">
                  {['O nas', 'Redakcja', 'Reklama', 'Współpraca', 'Kontakt'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-white transition-all duration-300 flex items-center gap-0 hover:gap-3 group-hover/link text-sm font-medium leading-relaxed hover:translate-x-1">
                        {item}
                      </a>
                    </li>
                  ))}
               </ul>
            </div>

            {/* Column 4 */}
            <div className="group">
               <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-8 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                  Prawne
               </h4>
               <ul className="space-y-4">
                  {['Regulamin', 'Polityka prywatności', 'Cookies', 'RODO', 'Zgłoszenia'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-slate-400 hover:text-white transition-all duration-300 flex items-center gap-0 hover:gap-3 group-hover/link text-sm font-medium leading-relaxed hover:translate-x-1">
                        {item}
                      </a>
                    </li>
                  ))}
               </ul>
            </div>
         </div>
         
         {/* Bottom Bar - Minimalist Tech */}
         <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-[11px] uppercase tracking-widest text-slate-600 font-bold flex items-center gap-4">
               <span>© 2026 Info Med Group</span>
               <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
               <span>All rights reserved</span>
            </div>
            
            <div className="flex items-center gap-6">
               <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-600 font-bold">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Systemy operacyjne
               </div>
               <div className="flex gap-4">
                  <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                     <Globe className="w-4 h-4" />
                  </a>
                  {/* Additional social placeholders could go here */}
               </div>
            </div>
         </div>
       </div>
    </footer>
  );
}