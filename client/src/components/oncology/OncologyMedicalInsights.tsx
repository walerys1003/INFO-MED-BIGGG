import { useState } from "react";
import { Activity, Share2, Info, ChevronDown, BarChart2, ArrowRight, Settings } from "lucide-react";

export function OncologyMedicalInsights() {
  return (
    <section className="py-20 bg-[#0F172A] text-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 flex items-center gap-3">
          <Activity className="w-8 h-8 text-[#C41E3A]" /> Medical Insights
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
           
           {/* Left: Efficacy Reports (Interactive Chart) */}
           <div className="bg-white/5 border border-white/10 rounded-[24px] p-8">
              <div className="flex justify-between items-start mb-8">
                 <h3 className="text-xl font-bold">Raporty Skuteczności</h3>
                 <div className="flex gap-2">
                    <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20"><Share2 className="w-4 h-4" /></button>
                 </div>
              </div>

              {/* Mockup Chart Area */}
              <div className="bg-black/20 rounded-[16px] p-6 mb-6 border border-white/5 h-[250px] relative flex items-end justify-between px-8 pb-4">
                 {/* Y-axis lines */}
                 <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-20 pointer-events-none">
                    <div className="border-t border-white w-full"></div>
                    <div className="border-t border-white w-full"></div>
                    <div className="border-t border-white w-full"></div>
                    <div className="border-t border-white w-full"></div>
                 </div>
                 
                 {/* Bars */}
                 <div className="w-12 bg-slate-600 h-[40%] rounded-t-lg relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">6.8m</div>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-400 font-bold uppercase">Chemo</span>
                 </div>
                 <div className="w-12 bg-emerald-500 h-[75%] rounded-t-lg relative group shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">14.2m</div>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-emerald-400 font-bold uppercase">Target</span>
                 </div>
                 <div className="w-12 bg-blue-500 h-[60%] rounded-t-lg relative group">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">11.4m</div>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-blue-400 font-bold uppercase">Immuno</span>
                 </div>
              </div>

              {/* Links List */}
              <div className="space-y-3">
                 <button className="w-full flex justify-between items-center text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 p-3 rounded-lg transition-colors border border-white/5">
                    <span>Pembrolizumab vs Nivolumab (NSCLC)</span>
                    <ArrowRight className="w-4 h-4" />
                 </button>
                 <button className="w-full flex justify-between items-center text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 p-3 rounded-lg transition-colors border border-white/5">
                    <span>Osimertinib 1L vs 2L (EGFR+)</span>
                    <ArrowRight className="w-4 h-4" />
                 </button>
                 <button className="w-full flex justify-between items-center text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 p-3 rounded-lg transition-colors border border-white/5">
                    <span>Trastuzumab Deruxtecan (Breast)</span>
                    <ArrowRight className="w-4 h-4" />
                 </button>
              </div>
           </div>

           {/* Right: Therapeutic Simulator */}
           <div className="bg-[#C41E3A] rounded-[24px] p-8 relative overflow-hidden text-white shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
              
              <div className="relative z-10">
                 <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-white" /> Symulator Terapeutyczny
                 </h3>

                 <div className="space-y-4 mb-8">
                    <div>
                       <label className="text-[10px] font-bold uppercase tracking-widest text-white/70 mb-1 block">Typ nowotworu</label>
                       <select className="w-full bg-black/20 border border-white/20 rounded-lg px-4 py-3 text-sm focus:outline-none appearance-none font-bold text-white">
                          <option>Niedrobnokomórkowy rak płuca</option>
                          <option>Czerniak</option>
                       </select>
                    </div>
                    <div>
                       <label className="text-[10px] font-bold uppercase tracking-widest text-white/70 mb-1 block">Mutacja</label>
                       <select className="w-full bg-black/20 border border-white/20 rounded-lg px-4 py-3 text-sm focus:outline-none appearance-none font-bold text-white">
                          <option>KRAS G12C</option>
                          <option>EGFR</option>
                       </select>
                    </div>
                    <div>
                       <label className="text-[10px] font-bold uppercase tracking-widest text-white/70 mb-1 block">Wiek Pacjenta</label>
                       <select className="w-full bg-black/20 border border-white/20 rounded-lg px-4 py-3 text-sm focus:outline-none appearance-none font-bold text-white">
                          <option>65-75 lat</option>
                          <option>&lt; 65 lat</option>
                       </select>
                    </div>
                 </div>

                 <button className="w-full bg-white text-[#C41E3A] py-4 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-colors shadow-lg">
                    Symuluj Terapię
                 </button>

                 <div className="mt-8 pt-6 border-t border-white/20 grid grid-cols-3 gap-4 text-center">
                    <div>
                       <span className="text-[10px] uppercase font-bold text-white/60 block mb-1">mOS</span>
                       <span className="text-2xl font-black">24.5</span>
                       <span className="text-[9px] block">mies.</span>
                    </div>
                    <div>
                       <span className="text-[10px] uppercase font-bold text-white/60 block mb-1">mPFS</span>
                       <span className="text-2xl font-black">12.8</span>
                       <span className="text-[9px] block">mies.</span>
                    </div>
                    <div>
                       <span className="text-[10px] uppercase font-bold text-white/60 block mb-1">Szansa</span>
                       <span className="text-2xl font-black text-emerald-300">82%</span>
                       <span className="text-[9px] block">sukcesu</span>
                    </div>
                 </div>
              </div>
           </div>

        </div>
      </div>
    </section>
  );
}