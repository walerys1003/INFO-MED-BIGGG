import { cn } from "@/lib/utils";
import { ArrowRight, ChevronRight, Play } from "lucide-react";
import { Specialization } from "@/lib/data";

interface SpecializationModuleProps {
  specialization: Specialization;
  variant: "premium" | "standard" | "compact";
  image: string;
}

export function SpecializationModule({ specialization, variant, image }: SpecializationModuleProps) {
  const color = `var(${specialization.colorVar})`;

  if (variant === "premium") {
    return (
      <div className="group h-full flex flex-col md:flex-row bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
        <div className="w-full md:w-[55%] relative overflow-hidden min-h-[250px] md:min-h-[400px]">
           <div className="absolute top-0 left-0 bg-white/90 backdrop-blur-sm px-4 py-1.5 z-20 rounded-br-2xl border-b border-r border-slate-100">
             <span className="text-xs font-black uppercase tracking-widest" style={{ color }}>
               {specialization.name}
             </span>
           </div>
           
           <img src={image} alt={specialization.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
           
           <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-4 drop-shadow-sm">
                Przełomowe badania w dziedzinie {specialization.name.toLowerCase()}
              </h3>
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-rose-400 transition-colors">
                Czytaj <ArrowRight className="w-4 h-4" />
              </button>
           </div>
        </div>
        
        <div className="w-full md:w-[45%] p-6 md:p-8 flex flex-col justify-between bg-white relative">
           <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 group/item cursor-pointer">
                   <div className="w-16 h-16 shrink-0 rounded-lg bg-slate-100 overflow-hidden relative">
                      <img src={`https://source.unsplash.com/random/100x100?medical,${specialization.slug},${i}`} className="w-full h-full object-cover opacity-80 group-hover/item:opacity-100 transition-opacity" alt="" />
                   </div>
                   <div className="flex flex-col">
                      <h4 className="text-sm font-bold text-slate-900 leading-snug mb-1 group-hover/item:text-[--color-brand-primary] transition-colors line-clamp-2">
                        Nowe standardy leczenia i diagnostyki w roku 2026
                      </h4>
                      <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Artykuł</span>
                   </div>
                </div>
              ))}
           </div>
           
           <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
              <button className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-2 group/all">
                Wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover/all:translate-x-1" />
              </button>
           </div>
        </div>
      </div>
    );
  }

  if (variant === "standard") {
    return (
      <div className="group h-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100">
        <div className="relative h-48 overflow-hidden">
           <div className="absolute top-4 left-4 z-20">
             <span className="bg-white/90 backdrop-blur px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest shadow-sm" style={{ color }}>
               {specialization.name}
             </span>
           </div>
           <img src={image} alt={specialization.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
           <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-lg font-bold text-white leading-tight drop-shadow-sm line-clamp-2">
                Kluczowe zmiany w wytycznych postępowania klinicznego
              </h3>
           </div>
        </div>
        
        <div className="p-5 flex-1 flex flex-col justify-between">
           <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="group/item cursor-pointer">
                   <h4 className="text-sm font-semibold text-slate-700 leading-snug group-hover/item:text-[--color-brand-primary] transition-colors flex justify-between gap-2">
                     <span>Analiza przypadków klinicznych: Raport miesięczny</span>
                     <ArrowRight className="w-4 h-4 shrink-0 opacity-0 group-hover/item:opacity-100 transition-opacity -translate-x-2 group-hover/item:translate-x-0" />
                   </h4>
                </div>
              ))}
           </div>
           
           <div className="mt-6 pt-4 border-t border-slate-50 flex justify-end">
              <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
                Wszystkie →
              </button>
           </div>
        </div>
      </div>
    );
  }
  
  // Compact Variant (Level 3)
  return (
    <div className="group h-full flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100">
       <div className="px-4 py-3 border-b border-slate-50 flex items-center justify-between">
          <span className="text-[9px] font-black uppercase tracking-widest truncate" style={{ color }}>
            {specialization.name}
          </span>
       </div>
       
       <div className="relative aspect-square overflow-hidden bg-slate-100">
         <img src={image} alt={specialization.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
         <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
       </div>
       
       <div className="p-4 flex-1 flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group/item cursor-pointer">
               <h4 className="text-xs font-medium text-slate-700 leading-snug mb-0.5 line-clamp-2 group-hover/item:text-slate-900 transition-colors">
                 Terapia skojarzona w praktyce szpitalnej
               </h4>
               <div className="flex justify-between items-center">
                 <span className="text-[9px] text-slate-400">14:00</span>
                 <span className="text-[9px] text-slate-300 opacity-0 group-hover/item:opacity-100 transition-opacity">→</span>
               </div>
            </div>
          ))}
       </div>
       
       <div className="bg-slate-50 px-4 py-2 text-center border-t border-slate-100">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-slate-900 transition-colors">Wszystkie</span>
       </div>
    </div>
  );
}