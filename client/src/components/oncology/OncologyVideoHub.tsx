import { Play, Download, Share2, Clock, CheckCircle2, MessageSquare, Award, List } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function OncologyVideoHub() {
  return (
    <section className="py-16 bg-[#F8F9FA]">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
           <h2 className="text-3xl font-bold text-slate-900 uppercase tracking-tight">Video Hub Onkologia</h2>
           <button className="text-xs font-bold uppercase tracking-widest text-[#C41E3A] border border-[#C41E3A] px-4 py-2 rounded-lg hover:bg-[#C41E3A] hover:text-white transition-colors">
              Wszystkie video
           </button>
        </div>

        {/* Categories Bar */}
        <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar">
           {['Wszystkie', 'Wywiady', 'Webinary', 'Konferencje', 'Procedury'].map((cat, i) => (
              <button key={cat} className={cn(
                 "px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap",
                 i === 0 ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              )}>
                 {cat}
              </button>
           ))}
        </div>

        {/* Featured Player */}
        <div className="bg-black rounded-[24px] overflow-hidden shadow-2xl mb-12">
           <div className="relative aspect-video w-full bg-slate-900 group cursor-pointer">
              <img src="https://source.unsplash.com/random/1200x800?surgery" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-24 h-24 bg-[#C41E3A] rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(196,30,58,0.5)] group-hover:scale-110 transition-transform">
                    <Play className="w-10 h-10 text-white fill-white ml-2" />
                 </div>
              </div>
           </div>
           
           <div className="p-8 text-white">
              <div className="flex items-start justify-between gap-8">
                 <div>
                    <h3 className="text-2xl font-bold mb-2">Immunoterapia nowej generacji w leczeniu zaawansowanego czerniaka</h3>
                    <p className="text-slate-400 text-sm mb-4">Prof. Anna Kowalska, Dr n. med. Jan Nowak</p>
                    <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                       <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> 45:00</span>
                       <span className="flex items-center gap-2"><Award className="w-4 h-4 text-[#C41E3A]" /> 2 pkt CME</span>
                    </div>
                 </div>
                 <div className="flex gap-3">
                    <button className="bg-[#C41E3A] hover:bg-[#a01830] text-white px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors">Oglądaj</button>
                    <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"><Download className="w-4 h-4" /> Slajdy</button>
                    <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Dyskusja</button>
                 </div>
              </div>

              {/* Chapters Bar */}
              <div className="mt-8 pt-6 border-t border-white/10">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3 block">Rozdziały</span>
                 <div className="flex gap-4 overflow-x-auto no-scrollbar">
                    {[
                       { time: "00:00", title: "Wstęp" },
                       { time: "05:30", title: "Diagnostyka molekularna" },
                       { time: "15:45", title: "Dobór terapii" },
                       { time: "32:10", title: "Zarządzanie AE" },
                       { time: "40:00", title: "Q&A" }
                    ].map((chap, i) => (
                       <button key={i} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap group">
                          <span className="text-[#C41E3A] font-mono text-xs group-hover:text-white transition-colors">{chap.time}</span>
                          <span className="text-slate-300 text-xs font-medium">{chap.title}</span>
                       </button>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Thumbnails Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
           {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="group cursor-pointer">
                 <div className="aspect-video bg-black rounded-[12px] overflow-hidden relative mb-3 shadow-md">
                    <img src={`https://source.unsplash.com/random/400x300?medical,${i}`} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <div className="w-10 h-10 bg-[#C41E3A] rounded-full flex items-center justify-center">
                          <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                       </div>
                    </div>
                    <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-mono px-1.5 rounded">12:45</div>
                    {i === 1 && (
                       <div className="absolute top-2 left-2 bg-white/90 text-[#C41E3A] text-[8px] font-bold uppercase px-1.5 py-0.5 rounded">CME</div>
                    )}
                 </div>
                 <h4 className="text-xs font-bold text-slate-900 leading-tight group-hover:text-[#C41E3A] transition-colors line-clamp-2">
                    Postępy w leczeniu raka nerki: ASCO 2026 Update
                 </h4>
              </div>
           ))}
        </div>
      </div>
    </section>
  );
}