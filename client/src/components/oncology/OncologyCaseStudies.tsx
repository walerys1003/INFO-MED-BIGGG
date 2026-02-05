import { useState } from "react";
import { CheckCircle2, Clock, Award, ChevronRight, Brain, AlertCircle, Timer } from "lucide-react";
import { cn } from "@/lib/utils";

const cases = [
  {
    id: 1,
    title: "Pacjent 64 lata z NSCLC i mutacją KRAS G12C",
    desc: "Analiza ścieżki terapeutycznej po niepowodzeniu immunoterapii pierwszej linii. Wybór leczenia celowanego.",
    difficulty: "Średni",
    time: "15 min",
    points: 2,
    image: "https://source.unsplash.com/random/400x300?xray,lungs",
    progress: 0
  },
  {
    id: 2,
    title: "Młoda pacjentka z TNBC",
    desc: "Wybór optymalnej terapii neoadjuwantowej.",
    difficulty: "Trudny",
    time: "20 min",
    points: 3,
    image: "https://source.unsplash.com/random/400x300?mammogram",
    progress: 45
  },
  {
    id: 3,
    title: "Czerniak z przerzutami do OUN",
    desc: "Strategia łączenia radioterapii stereotaktycznej.",
    difficulty: "Ekspert",
    time: "25 min",
    points: 4,
    image: "https://source.unsplash.com/random/400x300?mri,brain",
    progress: 100
  },
  {
    id: 4,
    title: "Rak trzustki border-line resectable",
    desc: "Kwalifikacja do leczenia operacyjnego.",
    difficulty: "Trudny",
    time: "18 min",
    points: 3,
    image: "https://source.unsplash.com/random/400x300?surgery",
    progress: 0
  },
  {
    id: 5,
    title: "HCC w podłożu marskości",
    desc: "Terapie systemowe vs loco-regionalne.",
    difficulty: "Średni",
    time: "12 min",
    points: 2,
    image: "https://source.unsplash.com/random/400x300?liver",
    progress: 0
  }
];

export function OncologyCaseStudies() {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">CME Education</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">Interaktywne Case Studies</h2>
          </div>
          
          <div className="flex items-center gap-6">
             {/* Progress Tracker Widget */}
             <div className="hidden md:flex flex-col items-end">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Twój Postęp CME</span>
                <div className="flex items-center gap-3">
                   <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="w-[35%] h-full bg-[#C41E3A]"></div>
                   </div>
                   <span className="text-sm font-black text-slate-900">12 / 40 pkt</span>
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           
           {/* Featured / Active Case (Large) */}
           <div className="lg:col-span-8">
              <div className="bg-white border border-slate-200 h-full flex flex-col md:flex-row shadow-sm hover:shadow-lg transition-all group cursor-pointer">
                 <div className="md:w-1/2 relative min-h-[300px] overflow-hidden">
                    <img src={cases[0].image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    
                    <div className="absolute top-4 left-4">
                       <span className="bg-[#C41E3A] text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest shadow-lg">
                          Case of the Week
                       </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
                        <div className="flex items-center gap-2">
                           <Timer className="w-4 h-4 text-[#C41E3A]" />
                           <span className="text-xs font-bold uppercase tracking-wide">Est. czas: {cases[0].time}</span>
                        </div>
                    </div>
                 </div>

                 <div className="md:w-1/2 p-8 flex flex-col justify-center relative">
                    <div className="absolute top-4 right-4 bg-slate-100 text-slate-600 px-2 py-1 text-[10px] font-black uppercase tracking-widest rounded">
                       +{cases[0].points} pkt CME
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 mb-2">Poziom: {cases[0].difficulty}</span>
                    <h3 className="text-2xl font-serif font-bold text-slate-900 leading-tight mb-4 group-hover:text-[#C41E3A] transition-colors">
                       {cases[0].title}
                    </h3>
                    <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                       {cases[0].desc}
                    </p>

                    <div className="mt-auto">
                       <button className="w-full bg-slate-900 hover:bg-[#C41E3A] text-white py-4 text-xs font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2 shadow-xl shadow-slate-900/10">
                          <Brain className="w-4 h-4" /> Rozpocznij Symulację
                       </button>
                    </div>
                 </div>
              </div>
           </div>

           {/* Grid of Mini Cases */}
           <div className="lg:col-span-4 grid grid-cols-1 gap-4">
              {cases.slice(1).map((c) => (
                 <div key={c.id} className="bg-white border border-slate-200 p-4 hover:border-[#C41E3A] hover:shadow-md transition-all cursor-pointer group flex gap-4 items-center">
                    <div className="w-16 h-16 bg-slate-100 shrink-0 overflow-hidden relative">
                       <img src={c.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                       {c.progress === 100 && (
                          <div className="absolute inset-0 bg-emerald-500/80 flex items-center justify-center">
                             <CheckCircle2 className="w-6 h-6 text-white" />
                          </div>
                       )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                       <div className="flex justify-between items-start mb-1">
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">{c.time}</span>
                          <span className="text-[9px] font-bold text-[#C41E3A] uppercase tracking-wide">+{c.points} CME</span>
                       </div>
                       <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-[#C41E3A] transition-colors">
                          {c.title}
                       </h4>
                       {c.progress > 0 && c.progress < 100 && (
                          <div className="w-full h-1 bg-slate-100 mt-2 rounded-full overflow-hidden">
                             <div className="h-full bg-orange-400" style={{ width: `${c.progress}%` }}></div>
                          </div>
                       )}
                    </div>
                 </div>
              ))}
              
              <button className="w-full border border-dashed border-slate-300 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 hover:border-slate-400 transition-colors">
                 Zobacz archiwum przypadków
              </button>
           </div>

        </div>
      </div>
    </section>
  );
}