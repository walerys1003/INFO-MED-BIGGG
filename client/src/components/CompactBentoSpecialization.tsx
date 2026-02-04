import { cn } from "@/lib/utils";
import { ArrowRight, Play, FileText, ChevronRight, Activity, Zap, ClipboardList, Brain, HeartPulse, Quote, BarChart3, Pill, Microscope } from "lucide-react";
import { Specialization, Article } from "@/lib/data";

interface BentoProps {
  specialization: Specialization;
  articles: Article[];
  heroImage: string;
}

// --- VARIANT A: "MINI HERO" (Infectious, Urology) ---
export function MiniHeroBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const listArticles = articles.slice(1, 6);

  return (
    <div className="flex flex-col gap-3 group/section h-full">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <h2 className="text-sm font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
           {specialization.name}
        </h2>
        <ArrowRight className="w-3 h-3 text-slate-300 group-hover/section:text-[--color-brand-primary] transition-colors" />
      </div>

      <div className="flex flex-col gap-3 flex-1">
         {/* Mini Hero */}
         <div className="relative aspect-video rounded-xl overflow-hidden group/card shadow-sm hover:shadow-md transition-all">
            <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-3 left-3 right-3">
               <h3 className="text-xs font-bold text-white leading-snug line-clamp-2 mb-1">
                  {mainArticle.title}
               </h3>
            </div>
         </div>

         {/* List */}
         <div className="flex flex-col gap-2 flex-1">
            {listArticles.map((article, idx) => (
               <div key={idx} className="flex items-start gap-2 group/item cursor-pointer">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-200 mt-1.5 group-hover/item:bg-[--color-brand-primary] transition-colors"></span>
                  <div>
                     <h4 className="text-[10px] font-bold text-slate-700 leading-snug line-clamp-2 group-hover/item:text-slate-900 transition-colors">
                        {article.title}
                     </h4>
                     <span className="text-[8px] text-slate-400 uppercase">{idx === 0 ? "2h" : idx === 1 ? "5h" : "1d"}</span>
                  </div>
               </div>
            ))}
         </div>

         {/* Report Module */}
         <div className="mt-auto bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between group/report cursor-pointer hover:bg-white transition-colors">
            <div className="flex items-center gap-2">
               <div className="bg-white p-1.5 rounded-lg border border-slate-100 text-slate-400 group-hover/report:text-[--color-brand-primary] transition-colors">
                  <FileText className="w-3 h-3" />
               </div>
               <div>
                  <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 block mb-0.5">Raport Tygodnia</span>
                  <span className="text-[9px] font-bold text-slate-900 block truncate max-w-[120px]">Antybiotykoodporność 2026</span>
               </div>
            </div>
            <span className="text-[8px] font-bold text-slate-400 uppercase">PDF</span>
         </div>
      </div>
    </div>
  );
}

// --- VARIANT B: "STACKED LIST" (Hematology, Ophthalmology) ---
export function StackedListBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const topArticles = articles.slice(0, 3);
  const listArticles = articles.slice(3, 6);

  return (
    <div className="flex flex-col gap-3 group/section h-full">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <h2 className="text-sm font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
           {specialization.name}
        </h2>
        <ArrowRight className="w-3 h-3 text-slate-300 group-hover/section:text-[--color-brand-primary] transition-colors" />
      </div>

      <div className="flex flex-col divide-y divide-slate-100">
         {topArticles.map((article, idx) => (
            <div key={idx} className="py-3 flex gap-3 group/item cursor-pointer first:pt-0">
               <div className="w-12 h-12 rounded-lg bg-slate-100 shrink-0 overflow-hidden">
                  <img src={`https://source.unsplash.com/random/100x100?eye,blood,${idx}`} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform" />
               </div>
               <div>
                  <h4 className="text-[10px] font-bold text-slate-900 leading-snug line-clamp-2 mb-1 group-hover/item:text-[--color-brand-primary] transition-colors">
                     {article.title}
                  </h4>
                  <p className="text-[9px] text-slate-500 line-clamp-1 mb-1">{article.excerpt}</p>
                  <span className="text-[8px] text-slate-400 uppercase font-medium">{idx === 0 ? "2h" : idx === 1 ? "4h" : "1d"}</span>
               </div>
            </div>
         ))}
      </div>

      <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-slate-100">
         {listArticles.map((article, idx) => (
            <div key={idx} className="flex items-center gap-2 group/link cursor-pointer">
               <span className="w-1 h-1 rounded-full bg-slate-300 group-hover/link:bg-[--color-brand-primary] transition-colors"></span>
               <span className="text-[9px] font-medium text-slate-600 truncate group-hover/link:text-slate-900 transition-colors">{article.title}</span>
               <span className="text-[8px] text-slate-300 ml-auto">{idx + 2}d</span>
            </div>
         ))}
      </div>
      
      <button className="mt-auto w-full py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors text-center border border-slate-100 rounded-lg hover:bg-slate-50">
         Zobacz wszystkie
      </button>
    </div>
  );
}

// --- VARIANT C: "FEATURED + PILLS" (Nephrology, Gynecology) ---
export function FeaturedPillsBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const pillArticles = articles.slice(1, 4);
  const listArticles = articles.slice(4, 6);

  return (
    <div className="flex flex-col gap-3 group/section h-full">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <h2 className="text-sm font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
           {specialization.name}
        </h2>
        <ArrowRight className="w-3 h-3 text-slate-300 group-hover/section:text-[--color-brand-primary] transition-colors" />
      </div>

      <div className="group/hero cursor-pointer mb-2">
         <div className="aspect-[4/3] w-full rounded-xl overflow-hidden mb-2 bg-slate-100 shadow-sm hover:shadow-md transition-all">
            <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/hero:scale-105" />
         </div>
         <h3 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 mb-1 group-hover/hero:text-[--color-brand-primary] transition-colors">
            {mainArticle.title}
         </h3>
         <p className="text-[9px] text-slate-500 line-clamp-2 leading-relaxed mb-2">
            {mainArticle.excerpt}
         </p>
         <span className="inline-block px-1.5 py-0.5 bg-slate-100 rounded text-[8px] font-bold uppercase tracking-wider text-slate-500 group-hover/hero:bg-[--color-brand-primary] group-hover/hero:text-white transition-colors">
            Klinika
         </span>
         <span className="text-[8px] text-slate-400 uppercase ml-2">2h temu</span>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-2">
         {pillArticles.map((article, idx) => (
            <div key={idx} className="bg-slate-50 p-1.5 rounded-lg border border-slate-100 hover:bg-white hover:border-slate-200 transition-all cursor-pointer group/pill h-full flex flex-col justify-between">
               <h4 className="text-[8px] font-bold text-slate-700 leading-tight line-clamp-3 mb-1 group-hover/pill:text-slate-900">
                  {article.title}
               </h4>
               <span className="text-[7px] text-slate-400 block">{idx === 0 ? "3h" : "1d"}</span>
            </div>
         ))}
      </div>

      <div className="mt-auto space-y-1">
         {listArticles.map((article, idx) => (
            <div key={idx} className="flex items-center gap-2">
               <span className="w-1 h-1 rounded-full bg-slate-300"></span>
               <span className="text-[9px] font-medium text-slate-500 truncate">{article.title}</span>
            </div>
         ))}
      </div>
    </div>
  );
}

// --- VARIANT D: "QUOTE + LIST" (Anesthesiology, Orthopedics) ---
export function QuoteListBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const listArticles = articles.slice(0, 6);

  return (
    <div className="flex flex-col gap-3 group/section h-full">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <h2 className="text-sm font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
           {specialization.name}
        </h2>
        <ArrowRight className="w-3 h-3 text-slate-300 group-hover/section:text-[--color-brand-primary] transition-colors" />
      </div>

      <div className="bg-white border border-slate-100 p-4 rounded-xl relative mb-3 shadow-sm">
         <Quote className="absolute top-2 left-2 w-4 h-4 text-slate-100" />
         <p className="text-[10px] font-serif italic text-slate-700 leading-relaxed text-center relative z-10 mb-2 pt-1">
            "Sztuczna inteligencja w diagnostyce obrazowej to już nie przyszłość, a teraźniejszość."
         </p>
         <div className="text-[8px] font-bold text-slate-400 text-center uppercase tracking-wider">— Dr. Jan Kowalski</div>
      </div>

      <div className="flex flex-col divide-y divide-slate-100 flex-1">
         {listArticles.slice(0, 3).map((article, idx) => (
            <div key={idx} className="py-2 group/item cursor-pointer">
               <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[8px] font-black uppercase tracking-wider text-slate-400 group-hover/item:text-[--color-brand-primary] transition-colors">
                     {idx === 0 ? "Diagnostyka" : idx === 1 ? "Terapia" : "Badania"}
                  </span>
                  <span className="text-[8px] text-slate-300">{idx === 0 ? "2h" : "5h"}</span>
               </div>
               <h4 className="text-[10px] font-bold text-slate-800 leading-snug line-clamp-2 group-hover/item:text-slate-900">
                  {article.title}
               </h4>
            </div>
         ))}
      </div>

      <div className="mt-auto pt-2 border-t border-slate-100 flex flex-col gap-1.5">
         {listArticles.slice(3, 6).map((article, idx) => (
            <div key={idx} className="flex items-center gap-2">
               <span className="w-1 h-1 rounded-full bg-slate-300"></span>
               <span className="text-[9px] font-medium text-slate-500 truncate">{article.title}</span>
            </div>
         ))}
      </div>
    </div>
  );
}

// --- VARIANT E: "GRID MICRO" (Allergology, Laryngology) ---
export function GridMicroBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const gridArticles = articles.slice(0, 4);
  const listArticles = articles.slice(4, 6);

  return (
    <div className="flex flex-col gap-3 group/section h-full">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <h2 className="text-sm font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
           {specialization.name}
        </h2>
        <ArrowRight className="w-3 h-3 text-slate-300 group-hover/section:text-[--color-brand-primary] transition-colors" />
      </div>

      <div className="grid grid-cols-2 gap-2 mb-2">
         {gridArticles.map((article, idx) => (
            <div key={idx} className="bg-white p-2 rounded-lg border border-slate-100 hover:shadow-sm hover:border-slate-200 transition-all group/card cursor-pointer h-20 flex flex-col justify-between">
               <h4 className="text-[9px] font-bold text-slate-800 leading-tight line-clamp-3 group-hover/card:text-[--color-brand-primary] transition-colors">
                  {article.title}
               </h4>
               <span className="text-[8px] text-slate-400 uppercase tracking-wider block mt-1">{idx === 0 ? "2h" : "1d"}</span>
            </div>
         ))}
      </div>

      <div className="flex flex-col gap-1.5 mb-2">
         {listArticles.map((article, idx) => (
            <div key={idx} className="flex items-center gap-2 cursor-pointer hover:text-slate-900 text-slate-600 transition-colors">
               <span className="w-1 h-1 rounded-full bg-slate-300"></span>
               <span className="text-[9px] font-medium truncate">{article.title}</span>
               <span className="text-[8px] text-slate-400 ml-auto">{idx + 3}d</span>
            </div>
         ))}
      </div>

      <div className="mt-auto bg-slate-900 text-white p-2.5 rounded-lg flex items-center justify-between cursor-pointer group/lab hover:bg-slate-800 transition-colors shadow-sm">
         <div className="flex items-center gap-2">
            <Microscope className="w-3 h-3 text-slate-400" />
            <span className="text-[9px] font-bold truncate max-w-[100px]">Badanie Kliniczne</span>
         </div>
         <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 group-hover/lab:text-white transition-colors">Info →</span>
      </div>
    </div>
  );
}