import { useState } from "react";
import { CheckCircle2, Clock, Brain, Timer, Award, ArrowRight, BarChart } from "lucide-react";
import { cn } from "@/lib/utils";

const cases = [
  {
    id: 1,
    title: "Pacjent 64 lata z NSCLC i mutacją KRAS G12C",
    desc: "Analiza ścieżki terapeutycznej po niepowodzeniu immunoterapii pierwszej linii. Wybór leczenia celowanego.",
    difficulty: "Średni",
    time: "15 min",
    points: 2,
    image: "https://source.unsplash.com/random/800x600?xray,lungs",
    progress: 0
  },
  {
    id: 2,
    title: "Młoda pacjentka z TNBC",
    difficulty: "Trudny",
    time: "20 min",
    points: 3,
    progress: 45
  },
  {
    id: 3,
    title: "Czerniak z przerzutami do OUN",
    difficulty: "Ekspert",
    time: "25 min",
    points: 4,
    progress: 100
  }
];

export function OncologyCaseStudies() {
  return (
    <section className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl font-bold text-slate-900 uppercase tracking-tight">Interaktywne Case Study</h2>
          <button className="text-xs font-bold uppercase tracking-widest text-[#C41E3A] border border-[#C41E3A] px-4 py-2 rounded-lg hover:bg-[#C41E3A] hover:text-white transition-colors">
            Wszystkie przypadki
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           
           {/* Featured Case (70%) */}
           <div className="lg:col-span-8">
              <div className="bg-slate-900 rounded-[24px] overflow-hidden relative min-h-[400px] group cursor-pointer shadow-lg">
                 <img src={cases[0].image} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                 
                 <div className="absolute top-6 left-6">
                    <span className="bg-[#C41E3A] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                       Featured Case
                    </span>
                 </div>

                 <div className="absolute bottom-0 left-0 w-full p-8 md:p-10">
                    <div className="flex items-center gap-4 text-slate-300 text-xs font-bold uppercase tracking-widest mb-3 font-mono">
                       <span>Mężczyzna, 64 lata</span>
                       <span>•</span>
                       <span>Stadium IV</span>
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
                       {cases[0].title}
                    </h3>
                    <div className="flex items-center gap-6 mb-8">
                        <span className="flex items-center gap-2 text-white text-xs font-bold bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                           <Award className="w-4 h-4 text-[#C41E3A]" /> {cases[0].points} pkt CME
                        </span>
                        <span className="flex items-center gap-2 text-white text-xs font-bold bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
                           <Timer className="w-4 h-4 text-slate-300" /> {cases[0].time}
                        </span>
                    </div>
                    <button className="bg-[#C41E3A] hover:bg-[#a01830] text-white px-8 py-3 rounded-[12px] text-xs font-bold uppercase tracking-widest transition-all shadow-lg flex items-center gap-2">
                       <Brain className="w-4 h-4" /> Rozpocznij Przypadek
                    </button>
                 </div>
              </div>
           </div>

           {/* Progress & List (30%) */}
           <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Progress Block */}
              <div className="bg-slate-50 border border-slate-200 rounded-[24px] p-6">
                 <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Twój Postęp CME</h4>
                 
                 <div className="mb-4">
                    <div className="flex justify-between text-xs font-bold text-slate-900 mb-2">
                       <span>Postęp całkowity</span>
                       <span>12 / 40 pkt</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                       <div className="w-[30%] h-full bg-[#C41E3A]"></div>
                    </div>
                 </div>

                 <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                       <div className="w-5 h-5 rounded border border-slate-300 bg-white flex items-center justify-center">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                       </div>
                       <span className="text-xs font-medium text-slate-600">3 ukończone</span>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-5 h-5 rounded border border-slate-300 bg-white"></div>
                       <span className="text-xs font-medium text-slate-600">1 w trakcie</span>
                    </div>
                 </div>
                 
                 <button className="w-full border border-slate-300 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-slate-100 transition-colors">
                    Pobierz Certyfikat
                 </button>
              </div>

              {/* Smaller Cases */}
              <div className="flex flex-col gap-3">
                 {cases.slice(1).map(c => (
                    <div key={c.id} className="bg-white border border-slate-200 p-4 rounded-[16px] hover:shadow-md cursor-pointer transition-all group">
                       <div className="flex justify-between items-start mb-1">
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{c.difficulty}</span>
                          <span className="text-[9px] font-bold text-[#C41E3A] uppercase tracking-widest">+{c.points} CME</span>
                       </div>
                       <h4 className="text-sm font-bold text-slate-900 leading-tight group-hover:text-[#C41E3A] transition-colors line-clamp-2 mb-2">
                          {c.title}
                       </h4>
                       {c.progress > 0 && (
                          <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                             <div className="h-full bg-emerald-500" style={{ width: `${c.progress}%` }}></div>
                          </div>
                       )}
                    </div>
                 ))}
              </div>

           </div>
        </div>
      </div>
    </section>
  );
}