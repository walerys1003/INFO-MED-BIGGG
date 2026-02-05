import { Check, Mail } from "lucide-react";

export function OncologySubscription() {
  return (
    <section className="py-20 bg-[#C41E3A] text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="max-w-[1000px] mx-auto px-4 md:px-6 relative z-10 text-center">
         <span className="bg-white/10 backdrop-blur-sm px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white border border-white/20 inline-block mb-6 shadow-lg">
            Dołącz do społeczności
         </span>
         <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
            Nie przegap przełomu w onkologii
         </h2>
         <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">
            Dołącz do 12,400+ onkologów otrzymujących spersonalizowane przeglądy doniesień.
         </p>

         <div className="bg-white rounded-none p-8 md:p-12 shadow-2xl text-left max-w-4xl mx-auto text-slate-900">
            <form className="space-y-8">
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                     <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Interesujące tematy</label>
                        <div className="space-y-2 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar">
                           {['Rak płuca', 'Rak piersi', 'Czerniak', 'Nowotwory GI', 'Immunoterapia', 'Ginekologia', 'Urologia', 'Hematoonkologia'].map((topic) => (
                              <label key={topic} className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-1 transition-colors">
                                 <input type="checkbox" className="accent-[#C41E3A] w-4 h-4 rounded-none border-slate-300" />
                                 <span className="text-sm font-bold text-slate-700">{topic}</span>
                              </label>
                           ))}
                        </div>
                     </div>
                     
                     <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Format Treści</label>
                        <div className="flex flex-wrap gap-4">
                           {['Artykuły', 'Video', 'Podcast', 'Raporty', 'Case Study'].map((format) => (
                              <label key={format} className="flex items-center gap-2 cursor-pointer">
                                 <input type="checkbox" defaultChecked className="accent-[#C41E3A] w-4 h-4 rounded-none" />
                                 <span className="text-xs font-bold text-slate-700">{format}</span>
                              </label>
                           ))}
                        </div>
                     </div>
                  </div>

                  <div className="space-y-6 border-l border-slate-100 pl-8">
                     <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Częstotliwość</label>
                        <div className="space-y-2">
                           {['Natychmiast (ważne)', 'Codziennie o 7:00', 'Raz w tygodniu', 'Raz w miesiącu'].map((freq, idx) => (
                              <label key={idx} className="flex items-center gap-2 cursor-pointer">
                                 <input type="radio" name="freq" defaultChecked={idx === 1} className="accent-[#C41E3A] w-4 h-4" />
                                 <span className="text-xs font-bold text-slate-700">{freq}</span>
                              </label>
                           ))}
                        </div>
                     </div>

                     <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Kanały</label>
                        <div className="flex gap-6">
                           <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" defaultChecked className="accent-[#C41E3A] w-4 h-4 rounded-none" />
                              <span className="text-xs font-bold text-slate-700">Email</span>
                           </label>
                           <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" className="accent-[#C41E3A] w-4 h-4 rounded-none" />
                              <span className="text-xs font-bold text-slate-700">Push</span>
                           </label>
                           <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" className="accent-[#C41E3A] w-4 h-4 rounded-none" />
                              <span className="text-xs font-bold text-slate-700">SMS (Alert)</span>
                           </label>
                        </div>
                     </div>

                     <div className="pt-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Email</label>
                        <input type="email" placeholder="jan.kowalski@szpital.pl" className="w-full bg-slate-50 border border-slate-200 p-3 text-sm font-bold focus:border-[#C41E3A] outline-none" />
                     </div>
                  </div>
               </div>

               <button type="button" className="w-full bg-[#0F172A] hover:bg-black text-white py-4 text-xs font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-lg mt-8">
                  <Mail className="w-4 h-4" /> Zapisz się bezpłatnie
               </button>
            </form>
         </div>

         <div className="mt-10 flex justify-center gap-8 text-white/60">
            <div className="flex items-center gap-2">
               <Check className="w-4 h-4 text-white" /> <span className="text-xs font-bold">100% spamu free</span>
            </div>
            <div className="flex items-center gap-2">
               <Check className="w-4 h-4 text-white" /> <span className="text-xs font-bold">Wypisz się kiedy chcesz</span>
            </div>
         </div>
      </div>
    </section>
  );
}