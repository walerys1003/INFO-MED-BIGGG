import { useState } from "react";
import { Activity, ArrowRight, BarChart, Settings, Share2, Info, ChevronDown } from "lucide-react";

export function OncologyMedicalInsights() {
  const [activeTab, setActiveTab] = useState("simulator");

  return (
    <section className="py-20 bg-[#0F172A] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C41E3A] rounded-full blur-[150px] opacity-20 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6 border-b border-white/10 pb-8">
          <div>
            <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block flex items-center gap-2">
              <Activity className="w-4 h-4" /> AI Analytics
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white">Medical Insights & Simulator</h2>
          </div>
          <div className="flex gap-4">
             <button className="text-xs font-bold uppercase tracking-widest text-white border-b-2 border-[#C41E3A] pb-1">Symulator</button>
             <button className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white pb-1 transition-colors">Raporty 2026</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Simulator Form (4 cols) */}
          <div className="lg:col-span-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-none p-8 relative">
             <div className="absolute top-0 left-0 w-1 h-full bg-[#C41E3A]"></div>
             
             <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 rounded bg-[#C41E3A] flex items-center justify-center shadow-lg shadow-red-900/40">
                   <Settings className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-bold">Symulacja Wyników</h3>
             </div>
             
             <div className="space-y-5 mb-8">
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Typ nowotworu</label>
                   <div className="relative">
                      <select className="w-full bg-black/40 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C41E3A] appearance-none rounded-none font-medium">
                         <option>Niedrobnokomórkowy rak płuca (NSCLC)</option>
                         <option>Rak piersi (Breast Cancer)</option>
                         <option>Czerniak (Melanoma)</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                   </div>
                </div>
                
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Mutacja wiodąca</label>
                   <div className="relative">
                      <select className="w-full bg-black/40 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C41E3A] appearance-none rounded-none font-medium">
                         <option>KRAS G12C</option>
                         <option>EGFR L858R</option>
                         <option>ALK rearrangement</option>
                         <option>BRAF V600E</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Wiek Pacjenta</label>
                      <input type="number" placeholder="65" className="w-full bg-black/40 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C41E3A] rounded-none font-medium" />
                   </div>
                   <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">ECOG</label>
                      <select className="w-full bg-black/40 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C41E3A] appearance-none rounded-none font-medium">
                         <option>0</option>
                         <option>1</option>
                         <option>2+</option>
                      </select>
                   </div>
                </div>
             </div>

             <button className="w-full bg-[#C41E3A] text-white hover:bg-[#a01830] py-4 text-xs font-black uppercase tracking-widest transition-colors shadow-lg flex items-center justify-center gap-2">
                Generuj Raport AI <Activity className="w-4 h-4" />
             </button>
          </div>

          {/* Results / Chart (8 cols) */}
          <div className="lg:col-span-8 bg-black/20 backdrop-blur-sm border border-white/5 p-8 relative overflow-hidden flex flex-col">
             
             <div className="flex justify-between items-start mb-8">
                <div>
                   <h4 className="text-sm font-bold uppercase tracking-wide text-white mb-1">Prognoza Wyników Klinicznych</h4>
                   <p className="text-[10px] text-slate-400">Na podstawie 124,000 przypadków z bazy NCI i badań 2024-2026</p>
                </div>
                <div className="flex gap-2">
                   <button className="text-slate-400 hover:text-white p-2 border border-white/10"><Share2 className="w-4 h-4" /></button>
                   <button className="text-slate-400 hover:text-white p-2 border border-white/10"><Info className="w-4 h-4" /></button>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Chart Area Mockup */}
                <div className="space-y-6">
                   <div>
                      <div className="flex justify-between text-xs font-bold text-white mb-2">
                         <span>Sotorasib + Chemo (Zalecane)</span>
                         <span className="text-emerald-400">14.2 mies. PFS</span>
                      </div>
                      <div className="w-full h-8 bg-white/5 relative">
                         <div className="absolute left-0 top-0 h-full bg-emerald-600 w-[85%] flex items-center px-3 text-[10px] font-bold text-white shadow-[0_0_15px_rgba(5,150,105,0.4)]">
                            HR 0.65
                         </div>
                      </div>
                   </div>
                   <div>
                      <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
                         <span>Docetaxel</span>
                         <span>6.8 mies. PFS</span>
                      </div>
                      <div className="w-full h-8 bg-white/5 relative">
                         <div className="absolute left-0 top-0 h-full bg-slate-600 w-[40%] flex items-center px-3 text-[10px] font-bold text-slate-300">
                            Reference
                         </div>
                      </div>
                   </div>
                   <div>
                      <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
                         <span>Immunoterapia mono</span>
                         <span>4.2 mies. PFS</span>
                      </div>
                      <div className="w-full h-8 bg-white/5 relative">
                         <div className="absolute left-0 top-0 h-full bg-slate-700 w-[25%]"></div>
                      </div>
                   </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white/5 p-4 border-l-2 border-emerald-500">
                      <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-1">Prawdopodobieństwo</span>
                      <span className="text-3xl font-black text-emerald-400">87%</span>
                      <span className="text-[10px] text-emerald-600 block mt-1">Skuteczności</span>
                   </div>
                   <div className="bg-white/5 p-4 border-l-2 border-[#C41E3A]">
                      <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-1">Ryzyko AE</span>
                      <span className="text-3xl font-black text-[#C41E3A]">Gr 3+</span>
                      <span className="text-[10px] text-red-400 block mt-1">Wymagany monitoring</span>
                   </div>
                </div>
             </div>

             <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 italic">
                   Symulacja ma charakter poglądowy i nie zastępuje decyzji klinicznej lekarza.
                </span>
                <button className="text-xs font-bold uppercase tracking-widest text-[#C41E3A] hover:text-white transition-colors flex items-center gap-2">
                   Pełny raport PDF <ArrowRight className="w-4 h-4" />
                </button>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}