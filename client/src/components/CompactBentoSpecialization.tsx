import { ArrowRight, ChevronRight, Play, Quote, Activity, TrendingUp, Calendar, FileText, User, Star } from "lucide-react";
import { Specialization, Article } from "@/lib/data";

interface BentoProps {
  specialization: Specialization;
  articles: Article[];
  heroImage: string;
}

// VARIANT 1: "GRAPHIC HERO" - Bold Image Focus
export function GraphicHeroBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const subArticles = articles.slice(1, 3);

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300 group">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
         <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-900">{specialization.name}</h3>
         </div>
         <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-slate-900 transition-colors" />
      </div>

      {/* Hero Image Area */}
      <div className="relative h-48 overflow-hidden">
         <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
         <div className="absolute bottom-0 left-0 p-4">
            <span className="inline-block px-2 py-0.5 rounded-md bg-white/20 backdrop-blur text-white text-[8px] font-black uppercase tracking-widest mb-2 border border-white/10">
               Breaking
            </span>
            <h4 className="text-sm font-black text-white leading-snug line-clamp-3 mb-1">
               {mainArticle.title}
            </h4>
         </div>
      </div>

      {/* List Area */}
      <div className="p-2 flex-1 flex flex-col gap-1 bg-slate-50/30">
         {subArticles.map((article, idx) => (
            <div key={idx} className="flex items-start gap-2 p-2 hover:bg-white rounded-lg transition-colors cursor-pointer group/item">
               <span className="text-[8px] font-bold text-slate-300 mt-0.5 min-w-[12px]">{idx + 1}.</span>
               <p className="text-[9px] font-bold text-slate-700 leading-snug line-clamp-2 group-hover/item:text-[--color-brand-primary]">
                  {article.title}
               </p>
            </div>
         ))}
      </div>
    </div>
  );
}

// VARIANT 2: "DATA STACK" - Information Dense
export function DataStackBento({ specialization, articles }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const list = articles.slice(0, 4);

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300 group">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
         <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></div>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-900">{specialization.name}</h3>
         </div>
         <div className="text-[8px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">LIVE</div>
      </div>

      {/* Content */}
      <div className="flex-1 p-1">
         {list.map((article, idx) => (
            <div key={idx} className="p-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer group/item flex gap-3">
               <div className="flex flex-col items-center justify-center w-8 h-8 rounded-lg bg-slate-100 shrink-0 text-slate-400 group-hover/item:bg-white group-hover/item:shadow-sm transition-all">
                  <FileText className="w-3.5 h-3.5" />
               </div>
               <div className="min-w-0">
                  <h4 className="text-[10px] font-bold text-slate-900 leading-snug line-clamp-2 mb-1 group-hover/item:text-[--color-brand-primary]">
                     {article.title}
                  </h4>
                  <div className="flex items-center gap-2">
                     <span className="text-[8px] font-medium text-slate-400 uppercase">{idx === 0 ? "2h" : "1d"} temu</span>
                     {idx === 0 && <span className="w-1 h-1 rounded-full bg-red-500 animate-pulse"></span>}
                  </div>
               </div>
            </div>
         ))}
      </div>

      {/* Footer Action */}
      <div className="p-3 bg-slate-50 border-t border-slate-100">
         <button className="w-full py-1.5 rounded-lg border border-slate-200 bg-white text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 hover:border-slate-300 transition-colors flex items-center justify-center gap-2">
            Więcej Raportów <ArrowRight className="w-3 h-3" />
         </button>
      </div>
    </div>
  );
}

// VARIANT 3: "VISUAL TYPO" - Typography & Gradient Focus
export function VisualTypoBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const subList = articles.slice(1, 3);

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-2xl overflow-hidden relative group hover:shadow-2xl hover:shadow-[--color-brand-primary]/20 transition-all duration-300">
       <div className="absolute inset-0">
          <img src={heroImage} className="w-full h-full object-cover opacity-20 mix-blend-overlay grayscale group-hover:grayscale-0 transition-all duration-700" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-900/60"></div>
       </div>
       
       <div className="relative z-10 flex flex-col h-full p-5">
          <div className="flex items-center justify-between mb-6">
             <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 border-b border-white/10 pb-1">
                {specialization.name}
             </h3>
             <Activity className="w-3 h-3 text-[--color-brand-primary]" />
          </div>

          <div className="mb-auto">
             <span className="text-[8px] font-black text-[--color-brand-primary] uppercase tracking-widest mb-2 block">Temat Dnia</span>
             <h4 className="text-lg font-black text-white leading-tight mb-3 group-hover:underline decoration-[--color-brand-primary] underline-offset-4 decoration-2">
                {mainArticle.title}
             </h4>
             <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                {mainArticle.excerpt}
             </p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
             {subList.map((article, idx) => (
                <div key={idx} className="flex items-center justify-between group/row cursor-pointer">
                   <p className="text-[9px] font-bold text-slate-300 truncate pr-2 group-hover/row:text-white transition-colors">
                      {article.title}
                   </p>
                   <ArrowRight className="w-3 h-3 text-slate-600 group-hover/row:text-white transition-colors shrink-0" />
                </div>
             ))}
          </div>
       </div>
    </div>
  );
}

// VARIANT 4: "SPLIT DOSE" - 50/50 Image & Content
export function SplitDoseBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const topArticle = articles[0];
  const bottomArticle = articles[1];

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300 group">
       {/* Top Half - Image */}
       <div className="h-1/2 relative overflow-hidden bg-slate-100 group cursor-pointer">
          <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute top-3 left-3">
             <span className="px-2 py-1 bg-white text-slate-900 text-[8px] font-black uppercase tracking-widest rounded shadow-sm">
               {specialization.name}
             </span>
          </div>
          <div className="absolute bottom-3 left-3 right-3">
             <h4 className="text-xs font-black text-white leading-tight line-clamp-2">
                {topArticle.title}
             </h4>
          </div>
       </div>

       {/* Bottom Half - Clean List */}
       <div className="h-1/2 p-4 flex flex-col justify-between bg-white">
          <div className="mb-2">
             <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">Wkrótce</span>
             <h4 className="text-xs font-bold text-slate-900 leading-tight line-clamp-3 group-hover:text-[--color-brand-primary] transition-colors cursor-pointer">
                {bottomArticle.title}
             </h4>
          </div>
          
          <div className="flex items-center gap-2 mt-auto">
             <div className="flex -space-x-1">
                {[1,2,3].map(i => (
                   <div key={i} className="w-5 h-5 rounded-full bg-slate-100 border border-white flex items-center justify-center text-[8px] font-bold text-slate-400">
                      {i}
                   </div>
                ))}
             </div>
             <span className="text-[8px] font-bold text-slate-400">+12 Art.</span>
          </div>
       </div>
    </div>
  );
}