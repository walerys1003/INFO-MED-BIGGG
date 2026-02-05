import { Mail, Bell, Smartphone } from "lucide-react";

export function OncologySubscription() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-white border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-12">
           <span className="bg-[#C41E3A]/10 text-[#C41E3A] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">
              Newsletter Premium
           </span>
           <h2 className="text-3xl font-bold text-slate-900">Spersonalizuj Powiadomienia Onkologiczne</h2>
           <p className="text-slate-500 mt-2">Wybierz tylko to, co Cię interesuje.</p>
        </div>

        <div className="bg-white rounded-[24px] shadow-xl border border-slate-100 p-8 md:p-12">
           <form className="grid grid-cols-1 md:grid-cols-3 gap-12">
              
              {/* Col 1: Topics */}
              <div>
                 <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6 border-b border-slate-100 pb-2">1. Wybierz Tematy</h3>
                 <div className="space-y-3">
                    {['Rak płuca', 'Rak piersi', 'Czerniak', 'Nowotwory GI', 'Immunoterapia', 'Terapie celowane', 'Ginekologia', 'Urologia'].map((topic) => (
                       <label key={topic} className="flex items-center gap-3 cursor-pointer group">
                          <div className="relative flex items-center">
                             <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded checked:bg-[#C41E3A] checked:border-[#C41E3A] transition-colors" />
                             <svg className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100 left-1" viewBox="0 0 14 14" fill="none">
                                <path d="M3 8L6 11L11 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                             </svg>
                          </div>
                          <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">{topic}</span>
                       </label>
                    ))}
                 </div>
              </div>

              {/* Col 2: Format */}
              <div>
                 <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6 border-b border-slate-100 pb-2">2. Format Treści</h3>
                 <div className="space-y-3">
                    {['Artykuły Naukowe', 'Video & Webinary', 'Podcasty', 'Wytyczne i Algorytmy', 'Case Study', 'Raporty rynkowe'].map((format) => (
                       <label key={format} className="flex items-center gap-3 cursor-pointer group">
                          <div className="relative flex items-center">
                             <input type="checkbox" defaultChecked className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded checked:bg-[#C41E3A] checked:border-[#C41E3A] transition-colors" />
                             <svg className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100 left-1" viewBox="0 0 14 14" fill="none">
                                <path d="M3 8L6 11L11 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                             </svg>
                          </div>
                          <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">{format}</span>
                       </label>
                    ))}
                 </div>
              </div>

              {/* Col 3: Freq & Channel */}
              <div className="flex flex-col h-full">
                 <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6 border-b border-slate-100 pb-2">3. Kanały i Czas</h3>
                 
                 <div className="mb-8">
                    <span className="text-[10px] font-bold uppercase text-slate-400 mb-3 block">Częstotliwość</span>
                    <div className="space-y-2">
                       {['Natychmiast (Alert)', 'Codziennie rano', 'Tygodniowe podsumowanie'].map((freq, i) => (
                          <label key={i} className="flex items-center gap-3 cursor-pointer">
                             <input type="radio" name="freq" defaultChecked={i===1} className="accent-[#C41E3A] w-4 h-4" />
                             <span className="text-sm font-medium text-slate-600">{freq}</span>
                          </label>
                       ))}
                    </div>
                 </div>

                 <div className="mb-8">
                    <span className="text-[10px] font-bold uppercase text-slate-400 mb-3 block">Kanały</span>
                    <div className="flex gap-4">
                       <label className="flex flex-col items-center gap-2 cursor-pointer p-3 border border-slate-200 rounded-lg hover:border-[#C41E3A] transition-colors w-full text-center bg-slate-50 peer-checked:bg-red-50">
                          <Mail className="w-5 h-5 text-slate-600" />
                          <span className="text-[10px] font-bold uppercase text-slate-500">Email</span>
                          <input type="checkbox" defaultChecked className="hidden" />
                       </label>
                       <label className="flex flex-col items-center gap-2 cursor-pointer p-3 border border-slate-200 rounded-lg hover:border-[#C41E3A] transition-colors w-full text-center bg-slate-50">
                          <Bell className="w-5 h-5 text-slate-600" />
                          <span className="text-[10px] font-bold uppercase text-slate-500">Push</span>
                          <input type="checkbox" className="hidden" />
                       </label>
                       <label className="flex flex-col items-center gap-2 cursor-pointer p-3 border border-slate-200 rounded-lg hover:border-[#C41E3A] transition-colors w-full text-center bg-slate-50">
                          <Smartphone className="w-5 h-5 text-slate-600" />
                          <span className="text-[10px] font-bold uppercase text-slate-500">SMS</span>
                          <input type="checkbox" className="hidden" />
                       </label>
                    </div>
                 </div>

                 <div className="mt-auto">
                    <button className="w-full bg-[#C41E3A] hover:bg-[#a01830] text-white py-4 rounded-[12px] text-xs font-black uppercase tracking-widest shadow-lg transition-all transform hover:-translate-y-1">
                       Zapisz Preferencje
                    </button>
                 </div>
              </div>

           </form>
        </div>
      </div>
    </section>
  );
}