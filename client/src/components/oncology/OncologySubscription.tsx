import { Check, Mail } from "lucide-react";

export function OncologySubscription() {
  return (
    <section className="py-20 bg-[#C41E3A] text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-white rounded-full blur-[100px] opacity-20"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-black rounded-full blur-[100px] opacity-20"></div>

      <div className="max-w-[1000px] mx-auto px-4 md:px-6 relative z-10 text-center">
         <span className="bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white border border-white/20 inline-block mb-6 shadow-lg">
            Dołącz do społeczności
         </span>
         <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
            Nie przegap przełomu w onkologii
         </h2>
         <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Dołącz do 12,400+ onkologów otrzymujących spersonalizowane przeglądy doniesień, zaproszenia na webinary i dostęp do strefy premium.
         </p>

         <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl text-left max-w-3xl mx-auto">
            <form className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                     <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Adres E-mail</label>
                     <input type="email" placeholder="jan.kowalski@szpital.pl" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-medium focus:outline-none focus:border-[#C41E3A]" />
                  </div>
                  <div>
                     <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Specjalizacja</label>
                     <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-medium focus:outline-none focus:border-[#C41E3A] appearance-none">
                        <option>Onkologia Kliniczna</option>
                        <option>Radioterapia</option>
                        <option>Chirurgia Onkologiczna</option>
                        <option>Inna</option>
                     </select>
                  </div>
               </div>

               <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Interesujące tematy (wybierz min. 1)</label>
                  <div className="flex flex-wrap gap-3">
                     {['Rak płuca', 'Rak piersi', 'Czerniak', 'Nowotwory GI', 'Immunoterapia', 'Ginekologia', 'Urologia'].map((topic) => (
                        <label key={topic} className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors">
                           <input type="checkbox" className="accent-[#C41E3A] w-4 h-4 rounded" />
                           <span className="text-xs font-bold text-slate-700">{topic}</span>
                        </label>
                     ))}
                  </div>
               </div>

               {/* Advanced Options */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Frequency */}
                 <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Częstotliwość</label>
                    <div className="space-y-2">
                       {['Natychmiast (ważne)', 'Codziennie o 7:00', 'Raz w tygodniu (Poniedziałek)', 'Raz w miesiącu'].map((freq, idx) => (
                          <label key={idx} className="flex items-center gap-2 cursor-pointer group">
                             <input type="radio" name="freq" defaultChecked={idx === 1} className="accent-[#C41E3A] w-4 h-4" />
                             <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{freq}</span>
                          </label>
                       ))}
                    </div>
                 </div>

                 {/* Channels & Format */}
                 <div className="space-y-6">
                    <div>
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Kanały</label>
                       <div className="flex flex-wrap gap-4">
                          <label className="flex items-center gap-2 cursor-pointer group">
                             <input type="checkbox" defaultChecked className="accent-[#C41E3A] w-4 h-4 rounded" />
                             <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900">Email</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer group">
                             <input type="checkbox" className="accent-[#C41E3A] w-4 h-4 rounded" />
                             <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900">Push</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer group">
                             <input type="checkbox" className="accent-[#C41E3A] w-4 h-4 rounded" />
                             <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900">SMS (pilne)</span>
                          </label>
                       </div>
                    </div>

                    <div>
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Format Treści</label>
                       <div className="flex flex-wrap gap-3">
                          {['Artykuły', 'Video', 'Podcast', 'Raporty', 'Case Study'].map((format) => (
                             <label key={format} className="flex items-center gap-2 cursor-pointer group">
                                <input type="checkbox" defaultChecked className="accent-[#C41E3A] w-4 h-4 rounded" />
                                <span className="text-xs font-bold text-slate-600 group-hover:text-slate-900">{format}</span>
                             </label>
                          ))}
                       </div>
                    </div>
                 </div>
               </div>

               <div className="pt-4 flex flex-col md:flex-row items-center gap-6">
                  <button type="button" className="w-full md:w-auto bg-[#C41E3A] hover:bg-[#8B0000] text-white px-8 py-4 rounded-xl text-xs font-black uppercase tracking-widest transition-colors shadow-lg shadow-red-900/20 flex items-center justify-center gap-2">
                     <Mail className="w-4 h-4" /> Zapisz się bezpłatnie
                  </button>
                  <p className="text-[10px] text-slate-400 leading-tight">
                     Klikając przycisk akceptujesz <a href="#" className="underline hover:text-[#C41E3A]">Regulamin</a> oraz <a href="#" className="underline hover:text-[#C41E3A]">Politykę Prywatności</a>.
                     Możesz wypisać się w każdej chwili.
                  </p>
               </div>
            </form>
         </div>

         <div className="mt-10 flex flex-wrap justify-center gap-8 text-white/60">
            <div className="flex items-center gap-2">
               <Check className="w-4 h-4 text-white" /> <span className="text-xs font-bold">Codzienny przegląd prasy</span>
            </div>
            <div className="flex items-center gap-2">
               <Check className="w-4 h-4 text-white" /> <span className="text-xs font-bold">Dostęp do Video Hub</span>
            </div>
            <div className="flex items-center gap-2">
               <Check className="w-4 h-4 text-white" /> <span className="text-xs font-bold">Punkty edukacyjne CME</span>
            </div>
         </div>
      </div>
    </section>
  );
}