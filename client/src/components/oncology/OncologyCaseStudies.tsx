import { useState } from "react";
import { CheckCircle2, Clock, Award, ChevronRight, Brain, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const cases = [
  {
    id: 1,
    title: "Pacjent 64 lata z NSCLC i mutacją KRAS G12C",
    desc: "Analiza ścieżki terapeutycznej po niepowodzeniu immunoterapii pierwszej linii.",
    difficulty: "Średni",
    time: "15 min",
    points: 2,
    image: "https://source.unsplash.com/random/400x300?xray,lungs",
    progress: 0
  },
  {
    id: 2,
    title: "Młoda pacjentka z potrójnie ujemnym rakiem piersi",
    desc: "Wybór optymalnej terapii neoadjuwantowej i dylematy chirurgiczne.",
    difficulty: "Trudny",
    time: "20 min",
    points: 3,
    image: "https://source.unsplash.com/random/400x300?mammogram",
    progress: 45
  },
  {
    id: 3,
    title: "Czerniak z przerzutami do OUN",
    desc: "Strategia łączenia radioterapii stereotaktycznej z immunoterapią.",
    difficulty: "Ekspert",
    time: "25 min",
    points: 4,
    image: "https://source.unsplash.com/random/400x300?mri,brain",
    progress: 100
  }
];

export function OncologyCaseStudies() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Symulacje Kliniczne</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">Interaktywne Case Studies</h2>
          </div>
          <div className="hidden md:flex items-center gap-4">
             <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 flex items-center gap-3">
                <div className="flex -space-x-2">
                   {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">U{i}</div>)}
                </div>
                <span className="text-xs font-bold text-slate-600">128 lekarzy rozwiązuje teraz</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           
           {/* Featured / Active Case (8 cols) */}
           <div className="lg:col-span-8">
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg hover:shadow-xl transition-all h-full flex flex-col md:flex-row">
                 <div className="md:w-1/2 relative min-h-[300px]">
                    <img src={cases[0].image} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/80"></div>
                    <div className="absolute top-4 left-4">
                       <span className="bg-[#C41E3A] text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                          Case of the Week
                       </span>
                    </div>
                 </div>
                 <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-4">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Poziom: {cases[0].difficulty}</span>
                       <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {cases[0].time}</span>
                    </div>
                    
                    <h3 className="text-2xl font-black text-slate-900 leading-tight mb-4">{cases[0].title}</h3>
                    <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                       {cases[0].desc}
                    </p>

                    <div className="mt-auto">
                       <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-slate-400 uppercase">Postęp</span>
                          <span className="text-xs font-bold text-slate-900">0%</span>
                       </div>
                       <div className="w-full h-2 bg-slate-100 rounded-full mb-6">
                          <div className="w-0 h-full bg-[#C41E3A] rounded-full"></div>
                       </div>
                       
                       <button className="w-full bg-slate-900 hover:bg-[#C41E3A] text-white py-4 rounded-xl text-xs font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-xl shadow-slate-900/10">
                          <Brain className="w-4 h-4" /> Rozpocznij Symulację
                       </button>
                    </div>
                 </div>
              </div>
           </div>

           {/* Side List (4 cols) */}
           <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="flex items-center justify-between px-2">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Twoja ścieżka rozwoju</span>
                 <span className="text-[10px] font-bold text-[#C41E3A] bg-red-50 px-2 py-0.5 rounded">12 pkt CME zgromadzone</span>
              </div>
              
              {cases.slice(1).map((c) => (
                 <div key={c.id} className="bg-white rounded-2xl p-4 border border-slate-200 hover:border-[#C41E3A]/30 hover:shadow-md transition-all cursor-pointer group flex gap-4">
                    <div className="w-20 h-20 rounded-xl bg-slate-100 shrink-0 overflow-hidden relative">
                       <img src={c.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                       {c.progress === 100 && (
                          <div className="absolute inset-0 bg-emerald-500/80 flex items-center justify-center">
                             <CheckCircle2 className="w-8 h-8 text-white" />
                          </div>
                       )}
                    </div>
                    <div className="flex flex-col justify-center min-w-0">
                       <div className="flex items-center gap-2 mb-1">
                          {c.progress === 100 ? (
                             <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1"><Award className="w-3 h-3" /> Ukończony</span>
                          ) : (
                             <span className="text-[9px] font-bold text-orange-500 uppercase tracking-wider flex items-center gap-1"><AlertCircle className="w-3 h-3" /> W toku {c.progress}%</span>
                          )}
                       </div>
                       <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 mb-2 group-hover:text-[#C41E3A] transition-colors">
                          {c.title}
                       </h4>
                       <span className="text-[10px] font-bold text-slate-400">+{c.points} pkt CME</span>
                    </div>
                 </div>
              ))}
              
              <button className="mt-2 w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors">
                 Zobacz archiwum przypadków
              </button>
           </div>

        </div>
      </div>
    </section>
  );
}