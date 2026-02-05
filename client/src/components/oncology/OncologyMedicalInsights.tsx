import { useState } from "react";
import { Activity, ArrowRight, BarChart, Settings, Share2 } from "lucide-react";

export function OncologyMedicalInsights() {
  const [activeTab, setActiveTab] = useState("simulator");

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C41E3A] rounded-full blur-[150px] opacity-20 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block flex items-center gap-2">
              <Activity className="w-4 h-4" /> AI-Driven Analytics
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white">Medical Insights & Reports</h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md md:text-right">
            Narzędzia wspomagające decyzje kliniczne oparte o analizę Big Data z najnowszych badań klinicznych (2024-2026).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Simulator Form (4 cols) */}
          <div className="lg:col-span-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6">
             <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#C41E3A] flex items-center justify-center shadow-lg shadow-red-900/40">
                   <Settings className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold">Symulator Terapii</h3>
             </div>
             
             <div className="space-y-4 mb-8">
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Typ nowotworu</label>
                   <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C41E3A] appearance-none">
                      <option>Niedrobnokomórkowy rak płuca (NSCLC)</option>
                      <option>Rak piersi (Breast Cancer)</option>
                      <option>Czerniak (Melanoma)</option>
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Mutacja wiodąca</label>
                   <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C41E3A] appearance-none">
                      <option>KRAS G12C</option>
                      <option>EGFR L858R</option>
                      <option>ALK rearrangement</option>
                      <option>BRAF V600E</option>
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Linia leczenia</label>
                   <div className="grid grid-cols-3 gap-2">
                      <button className="bg-[#C41E3A] text-white py-2 rounded-lg text-xs font-bold">1. linia</button>
                      <button className="bg-white/10 hover:bg-white/20 text-slate-300 py-2 rounded-lg text-xs font-bold transition-colors">2. linia</button>
                      <button className="bg-white/10 hover:bg-white/20 text-slate-300 py-2 rounded-lg text-xs font-bold transition-colors">3.+</button>
                   </div>
                </div>
             </div>

             <button className="w-full bg-white text-slate-900 hover:bg-slate-200 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-colors shadow-lg">
                Generuj Raport AI
             </button>
          </div>

          {/* Results / Chart (8 cols) */}
          <div className="lg:col-span-8 bg-black/20 backdrop-blur-sm border border-white/5 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-center items-center text-center">
             <div className="absolute inset-0 bg-gradient-to-br from-[#C41E3A]/10 to-transparent"></div>
             
             {/* Mock Chart Area */}
             <div className="relative z-10 w-full max-w-2xl">
                <div className="flex items-center justify-between mb-8">
                   <h4 className="text-sm font-bold uppercase tracking-wide text-slate-300">Prognozowane wyniki (Median PFS)</h4>
                   <button className="text-slate-400 hover:text-white transition-colors"><Share2 className="w-4 h-4" /></button>
                </div>
                
                <div className="space-y-6">
                   {/* Bar 1 */}
                   <div>
                      <div className="flex justify-between text-xs font-bold text-white mb-2">
                         <span>Sotorasib + Chemo</span>
                         <span>14.2 mies.</span>
                      </div>
                      <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
                         <div className="w-[85%] h-full bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                      </div>
                   </div>
                   {/* Bar 2 */}
                   <div>
                      <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
                         <span>Docetaxel</span>
                         <span>6.8 mies.</span>
                      </div>
                      <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
                         <div className="w-[40%] h-full bg-slate-500 rounded-full"></div>
                      </div>
                   </div>
                   {/* Bar 3 */}
                   <div>
                      <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
                         <span>Immunoterapia mono</span>
                         <span>4.2 mies.</span>
                      </div>
                      <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
                         <div className="w-[25%] h-full bg-slate-600 rounded-full"></div>
                      </div>
                   </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                   <div className="text-left">
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Prawdopodobieństwo sukcesu</p>
                      <span className="text-2xl font-black text-white">87%</span>
                      <span className="text-xs text-emerald-400 ml-2 font-bold">Wysokie</span>
                   </div>
                   <button className="text-[10px] font-bold uppercase tracking-widest text-[#C41E3A] hover:text-white transition-colors flex items-center gap-1">
                      Zobacz pełną analizę <ArrowRight className="w-3 h-3" />
                   </button>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}