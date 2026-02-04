import { cn } from "@/lib/utils";
import { ArrowRight, Play, FileText, ChevronRight, Activity, Zap, ClipboardList, Brain, HeartPulse, Quote, BarChart3, Pill } from "lucide-react";
import { Specialization, Article } from "@/lib/data";

interface BentoProps {
  specialization: Specialization;
  articles: Article[];
  heroImage: string;
}

// --- PULMONOLOGY: "L-SHAPE" ---
export function PulmonologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const rightArticles = articles.slice(1, 4);
  const bottomArticles = articles.slice(4, 7);

  return (
    <div className="flex flex-col gap-5 group/section">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
         {/* Left Column (2/3): Hero + Bottom Row */}
         <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Hero */}
            <div className="relative rounded-[2rem] overflow-hidden group shadow-md hover:shadow-xl transition-all border border-slate-100 bg-white h-[320px]">
               <div className="absolute top-5 left-5 z-10">
                  <span className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-900 shadow-sm border border-white/20">
                    {specialization.name}
                  </span>
               </div>
               <div className="flex h-full">
                  <div className="w-1/2 overflow-hidden relative">
                     <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="w-1/2 p-6 flex flex-col justify-center">
                     <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-[1.1] mb-3 group-hover:text-[--color-brand-primary] transition-colors line-clamp-3 tracking-tight">
                        {mainArticle.title}
                     </h3>
                     <p className="text-slate-500 text-xs font-medium line-clamp-3 mb-5 leading-relaxed">{mainArticle.excerpt}</p>
                     <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">3 godz. temu</span>
                  </div>
               </div>
            </div>

            {/* Bottom Strip of 3 */}
            <div className="grid grid-cols-3 gap-4">
               {bottomArticles.map((article, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all group/mini">
                     <h5 className="text-[10px] font-bold text-slate-800 leading-snug line-clamp-2 mb-2 group-hover/mini:text-slate-900">
                        {article.title}
                     </h5>
                     <span className="text-[8px] text-slate-400 uppercase tracking-wider block font-bold">
                        {idx === 0 ? "1d" : idx === 1 ? "2d" : "3d"}
                     </span>
                  </div>
               ))}
            </div>
         </div>

         {/* Right Column (1/3): Stack of 3 */}
         <div className="flex flex-col gap-4 h-full">
            {rightArticles.map((article, idx) => (
               <div key={idx} className="flex-1 bg-white p-5 rounded-[2rem] border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all flex flex-col justify-center group/card">
                  <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 group-hover/card:text-[--color-brand-primary] transition-colors mb-2">
                     {article.title}
                  </h4>
                  <p className="text-[10px] text-slate-500 line-clamp-1 mb-3 font-medium opacity-80">{article.excerpt}</p>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{idx === 0 ? "2h" : idx === 1 ? "4h" : "6h"}</span>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}

// --- RHEUMATOLOGY: "STACKED CARDS" ---
export function RheumatologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const midArticles = articles.slice(1, 3);
  const bottomArticles = articles.slice(3, 7);

  return (
    <div className="flex flex-col gap-5 group/section">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Full Width Banner */}
      <div className="relative w-full aspect-[21/9] md:aspect-[21/8] rounded-[2rem] overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all">
         <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
         <div className="absolute bottom-6 left-6 right-6">
            <span className="text-[9px] font-black uppercase tracking-widest text-white/80 mb-2 block">{specialization.name}</span>
            <h3 className="text-xl md:text-3xl font-black text-white leading-tight line-clamp-2 drop-shadow-sm tracking-tight">
               {mainArticle.title}
            </h3>
         </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
         {/* Image Card */}
         <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all group/card">
            <div className="aspect-video w-full rounded-2xl overflow-hidden mb-4 bg-slate-100 shadow-inner">
               <img src={`https://source.unsplash.com/random/400x300?joint,${1}`} className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 mb-3 group-hover/card:text-[--color-brand-primary] transition-colors">
               {midArticles[0].title}
            </h4>
            <div className="flex items-center justify-between">
               <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">2h temu</span>
               <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
            </div>
         </div>

         {/* Text Card */}
         <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex flex-col justify-center group/text hover:bg-white hover:shadow-md transition-all">
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2" style={{ color }}>{specialization.name}</span>
            <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-3 mb-4 group-hover/text:text-[--color-brand-primary] transition-colors">
               {midArticles[1].title}
            </h4>
            <p className="text-xs text-slate-500 line-clamp-3 mb-4 leading-relaxed font-medium opacity-80">
               {midArticles[1].excerpt}
            </p>
            <span className="text-[9px] font-bold text-slate-400 uppercase mt-auto tracking-wider">5 godzin temu</span>
         </div>
      </div>

      {/* Bottom Mini Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
         {bottomArticles.map((article, idx) => (
            <div key={idx} className="group/mini cursor-pointer p-2 hover:bg-slate-50 rounded-xl transition-colors">
               <h5 className="text-[10px] font-bold text-slate-700 leading-snug line-clamp-2 mb-1 group-hover/mini:text-[--color-brand-primary] transition-colors">
                  {article.title}
               </h5>
               <span className="text-[8px] text-slate-400 uppercase tracking-wider font-bold">
                  {idx === 0 ? "1d" : idx === 1 ? "2d" : idx === 2 ? "3d" : "5d"}
               </span>
            </div>
         ))}
      </div>
    </div>
  );
}

// --- GASTROENTEROLOGY: "SPLIT DIAGONAL" ---
export function GastroenterologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const sideArticles = articles.slice(1, 4);
  const listArticles = articles.slice(4, 7);

  return (
    <div className="flex flex-col gap-5 group/section">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
         {/* Tall Left */}
         <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all group/card flex flex-col h-full">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden mb-5 relative shadow-sm">
               <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105" />
               <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm">
                  3 godz.
               </div>
            </div>
            <h3 className="text-lg font-black text-slate-900 leading-tight mb-3 group-hover/card:text-[--color-brand-primary] transition-colors line-clamp-2 tracking-tight">
               {mainArticle.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-4 leading-relaxed mb-4 font-medium opacity-90">
               {mainArticle.excerpt}
            </p>
            <span className="text-[9px] font-black uppercase tracking-widest mt-auto" style={{ color }}>{specialization.name}</span>
         </div>

         {/* Stack Right */}
         <div className="flex flex-col gap-4">
            {sideArticles.map((article, idx) => (
               <div key={idx} className="bg-slate-50 p-4 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-md transition-all flex items-start gap-4 group/mini">
                  <div className="w-16 h-16 rounded-2xl bg-slate-200 shrink-0 overflow-hidden shadow-sm">
                     <img src={`https://source.unsplash.com/random/100x100?stomach,${idx}`} className="w-full h-full object-cover" />
                  </div>
                  <div>
                     <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 mb-2 group-hover/mini:text-[--color-brand-primary] transition-colors">
                        {article.title}
                     </h4>
                     <p className="text-[10px] text-slate-500 line-clamp-1 mb-1 hidden sm:block opacity-80">{article.excerpt}</p>
                     <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">
                        {idx === 0 ? "2h" : idx === 1 ? "4h" : "1d"}
                     </span>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* Bottom Text List */}
      <div className="bg-slate-50/50 rounded-2xl p-4 flex flex-wrap gap-x-8 gap-y-3 text-[10px] font-medium text-slate-600 border border-slate-100/50">
         {listArticles.map((article, idx) => (
            <div key={idx} className="flex items-center gap-2.5 cursor-pointer hover:text-slate-900 transition-colors">
               <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
               <span className="truncate max-w-[200px] font-bold">{article.title}</span>
               <span className="text-slate-400 text-[8px] uppercase font-bold">[{idx + 2}d]</span>
            </div>
         ))}
      </div>
    </div>
  );
}

// --- DERMATOLOGY: "GALLERY MASONRY" ---
export function DermatologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const galleryArticles = articles.slice(0, 4); // 2x2 grid
  const tallArticle = articles[4]; // Tall right

  return (
    <div className="flex flex-col gap-5 group/section">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
         {/* 2x2 Grid Left */}
         <div className="md:col-span-2 grid grid-cols-2 gap-4">
            {galleryArticles.map((article, idx) => (
               <div key={idx} className="bg-white p-3 rounded-[1.5rem] border border-slate-100 hover:shadow-lg transition-all group/card flex flex-col gap-3">
                  <div className="aspect-square w-full rounded-2xl overflow-hidden relative shadow-inner">
                     <img src={`https://source.unsplash.com/random/200x200?skin,${idx}`} className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500" />
                     <div className="absolute bottom-2 left-2 right-2 bg-white/90 backdrop-blur rounded-lg p-1.5 text-center">
                        <span className="text-[8px] font-black text-slate-900 uppercase tracking-wider block">{idx === 0 ? "2h" : idx === 1 ? "4h" : idx === 2 ? "1d" : "2d"}</span>
                     </div>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 group-hover/card:text-[--color-brand-primary] transition-colors text-center px-1">
                     {article.title}
                  </h4>
               </div>
            ))}
         </div>

         {/* Tall Right */}
         <div className="bg-slate-50 p-5 rounded-[2rem] border border-slate-100 flex flex-col h-full group/tall hover:bg-white hover:shadow-lg transition-all">
            <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden mb-5 shadow-sm">
               <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/tall:scale-105" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-3 mb-3 group-hover/tall:text-[--color-brand-primary] transition-colors">
               {tallArticle.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-4 leading-relaxed mb-4 font-medium opacity-80">
               {tallArticle.excerpt}
            </p>
            <span className="text-[9px] font-black uppercase tracking-widest mt-auto text-slate-400">5 godzin temu</span>
         </div>
      </div>

      <button className="w-full py-3 bg-slate-50 rounded-2xl border border-slate-100 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-md transition-all flex items-center justify-center gap-2">
         <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[9px] font-serif italic text-slate-600">i</span>
         Galeria przypadków klinicznych (+12)
      </button>
    </div>
  );
}

// --- PSYCHIATRY: "QUOTE HIGHLIGHT" ---
export function PsychiatryBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const topArticles = articles.slice(0, 2);
  const midArticles = articles.slice(2, 4);
  const listArticles = articles.slice(4, 7);

  return (
    <div className="flex flex-col gap-5 group/section">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Quote Block */}
      <div className="bg-indigo-50/50 p-8 rounded-[2rem] border border-indigo-100 relative overflow-hidden group hover:bg-indigo-50 transition-colors">
         <Quote className="absolute top-6 left-6 w-10 h-10 text-indigo-200/50" />
         <div className="relative z-10 text-center px-6">
            <span className="text-[9px] font-black uppercase tracking-widest text-indigo-400 mb-4 block">Cytat Tygodnia</span>
            <p className="text-base md:text-lg font-serif italic text-indigo-900 leading-relaxed mb-5">
               "Depresja lekooporna wymaga podejścia multimodalnego - sama farmakoterapia to za mało."
            </p>
            <div className="text-xs font-bold text-indigo-700">— Prof. dr hab. Jan Kowalski, 2026</div>
         </div>
      </div>

      {/* Two Columns */}
      <div className="grid grid-cols-2 gap-5">
         {topArticles.map((article, idx) => (
            <div key={idx} className="bg-white p-4 rounded-[1.5rem] border border-slate-100 hover:shadow-lg transition-all group/card">
               <div className="aspect-video w-full rounded-xl overflow-hidden mb-3 bg-slate-100 shadow-sm">
                  <img src={`https://source.unsplash.com/random/200x150?brain,${idx}`} className="w-full h-full object-cover group-hover/card:scale-105 transition-transform" />
               </div>
               <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 mb-2 group-hover/card:text-[--color-brand-primary] transition-colors">
                  {article.title}
               </h4>
               <span className="text-[8px] text-slate-400 uppercase tracking-wider font-bold">{idx === 0 ? "2h" : "5h"}</span>
            </div>
         ))}
      </div>

      {/* Middle Row: Mini Articles + Calculator */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         {midArticles.map((article, idx) => (
            <div key={idx} className="bg-white p-4 rounded-3xl border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all group/mini">
               <h5 className="text-[10px] font-bold text-slate-800 leading-snug line-clamp-2 mb-2 group-hover/mini:text-slate-900">
                  {article.title}
               </h5>
               <span className="text-[8px] text-slate-400 uppercase tracking-wider font-bold">{idx === 0 ? "1d" : "2d"}</span>
            </div>
         ))}
         <div className="bg-indigo-600 text-white p-4 rounded-3xl flex flex-col justify-center items-center text-center cursor-pointer hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 group/calc">
            <span className="text-[8px] font-black uppercase tracking-widest opacity-80 mb-2">Skala Tygodnia</span>
            <div className="font-bold text-sm mb-2 group-hover/calc:scale-105 transition-transform">PHQ-9: Depresja</div>
            <span className="text-[8px] bg-white/20 px-3 py-1 rounded-full font-bold">Otwórz</span>
         </div>
      </div>

      {/* Bottom List */}
      <div className="flex flex-wrap gap-4 text-[9px] font-medium text-slate-500 pt-3 border-t border-slate-100">
         {listArticles.map((article, idx) => (
            <span key={idx} className="flex items-center gap-1.5 hover:text-slate-900 cursor-pointer transition-colors bg-slate-50 px-2 py-1 rounded-full">
               <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
               <span className="truncate max-w-[120px] font-bold">{article.title}</span>
            </span>
         ))}
      </div>
    </div>
  );
}

// --- ENDOCRINOLOGY: "DATA DASHBOARD" ---
export function EndocrinologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const gridArticles = articles.slice(1, 4);
  const smallArticles = articles.slice(4, 6);

  return (
    <div className="flex flex-col gap-5 group/section">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
         {/* Data Card */}
         <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex flex-col justify-between group hover:bg-amber-100/50 transition-colors">
            <div className="flex items-center gap-2 text-amber-700 mb-4">
               <BarChart3 className="w-4 h-4" />
               <span className="text-[9px] font-black uppercase tracking-widest">Trend Miesiąca</span>
            </div>
            <div className="mb-4">
               <h4 className="font-bold text-amber-950 text-sm mb-4">Otyłość w Polsce</h4>
               <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] text-amber-800 font-mono">
                     <span className="w-8 font-bold">2020</span>
                     <div className="h-2.5 bg-amber-200/50 rounded-full w-[32%] relative overflow-hidden">
                        <div className="absolute inset-0 bg-amber-200"></div>
                     </div> 32%
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-amber-800 font-mono">
                     <span className="w-8 font-bold">2023</span>
                     <div className="h-2.5 bg-amber-300/50 rounded-full w-[48%] relative overflow-hidden">
                        <div className="absolute inset-0 bg-amber-300"></div>
                     </div> 48%
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-amber-900 font-black font-mono">
                     <span className="w-8">2026</span>
                     <div className="h-2.5 bg-amber-500 rounded-full w-[67%] relative overflow-hidden shadow-sm">
                        <div className="absolute inset-0 bg-amber-500 animate-pulse"></div>
                     </div> 67%
                  </div>
               </div>
            </div>
            <button className="text-[9px] font-bold uppercase tracking-widest text-amber-700 hover:text-amber-900 text-left bg-white/50 w-fit px-3 py-1 rounded-full">
               Pełny raport →
            </button>
         </div>

         {/* Main Article */}
         <div className="bg-white p-5 rounded-[2rem] border border-slate-100 hover:shadow-lg transition-all group/card">
            <div className="aspect-video w-full rounded-2xl overflow-hidden mb-4 bg-slate-100 shadow-sm">
               <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 mb-3 group-hover/card:text-[--color-brand-primary] transition-colors">
               {mainArticle.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3 font-medium opacity-80">
               {mainArticle.excerpt}
            </p>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">2h temu</span>
         </div>
      </div>
    </div>
  );
}