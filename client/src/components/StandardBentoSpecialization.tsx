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
  const sideArticles = articles.slice(1, 3);
  const bottomArticles = articles.slice(3, 7);

  return (
    <div className="flex flex-col gap-4 group/section">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="flex flex-col gap-4">
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-auto lg:h-[320px]">
            {/* Main L-Shape Hero */}
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all border border-slate-100 bg-white">
               <div className="absolute top-4 left-4 z-10">
                  <span className="bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                    {specialization.name}
                  </span>
               </div>
               <div className="flex flex-col h-full">
                  <div className="h-[60%] overflow-hidden relative">
                     <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-center">
                     <h3 className="text-lg md:text-xl font-bold text-slate-900 leading-tight mb-2 group-hover:text-[--color-brand-primary] transition-colors line-clamp-2">
                        {mainArticle.title}
                     </h3>
                     <p className="text-slate-500 text-xs line-clamp-2">{mainArticle.excerpt}</p>
                     <span className="text-[9px] text-slate-400 font-bold uppercase mt-3">3 godz. temu</span>
                  </div>
               </div>
            </div>

            {/* Side Column */}
            <div className="flex flex-col gap-4">
               {sideArticles.map((article, idx) => (
                  <div key={idx} className="flex-1 bg-white p-4 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all flex flex-col justify-center group/card">
                     <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-lg bg-slate-100 shrink-0 overflow-hidden">
                           <img src={`https://source.unsplash.com/random/100x100?lungs,${idx}`} className="w-full h-full object-cover" />
                        </div>
                        <div>
                           <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 group-hover/card:text-[--color-brand-primary] transition-colors mb-1">
                              {article.title}
                           </h4>
                           <span className="text-[9px] text-slate-400 font-medium">{idx === 0 ? "2h" : "5h"}</span>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Bottom Strip */}
         <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {bottomArticles.map((article, idx) => (
               <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-100 hover:bg-white transition-colors group/mini">
                  <h5 className="text-[10px] font-bold text-slate-700 leading-snug line-clamp-2 mb-1 group-hover/mini:text-slate-900">
                     {article.title}
                  </h5>
                  <span className="text-[8px] text-slate-400 uppercase tracking-wider block">
                     {idx === 0 ? "1d" : idx === 1 ? "2d" : idx === 2 ? "3d" : "1 tydzień"}
                  </span>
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
    <div className="flex flex-col gap-4 group/section">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Full Width Banner */}
      <div className="relative w-full aspect-[21/9] md:aspect-[21/8] rounded-2xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-all">
         <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
         <div className="absolute bottom-4 left-4 right-4">
            <span className="text-[9px] font-black uppercase tracking-widest text-white/80 mb-1 block">{specialization.name}</span>
            <h3 className="text-lg md:text-2xl font-bold text-white leading-tight line-clamp-2">
               {mainArticle.title}
            </h3>
         </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         {/* Image Card */}
         <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group/card">
            <div className="aspect-video w-full rounded-lg overflow-hidden mb-3 bg-slate-100">
               <img src={`https://source.unsplash.com/random/400x300?joint,${1}`} className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 mb-2 group-hover/card:text-[--color-brand-primary] transition-colors">
               {midArticles[0].title}
            </h4>
            <div className="flex items-center justify-between">
               <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">2h temu</span>
               <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }}></span>
            </div>
         </div>

         {/* Text Card */}
         <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col justify-center group/text hover:bg-white hover:shadow-sm transition-all">
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2" style={{ color }}>{specialization.name}</span>
            <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-3 mb-3 group-hover/text:text-[--color-brand-primary] transition-colors">
               {midArticles[1].title}
            </h4>
            <p className="text-xs text-slate-500 line-clamp-3 mb-4 leading-relaxed">
               {midArticles[1].excerpt}
            </p>
            <span className="text-[9px] font-bold text-slate-400 uppercase mt-auto">5 godzin temu</span>
         </div>
      </div>

      {/* Bottom Mini Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
         {bottomArticles.map((article, idx) => (
            <div key={idx} className="group/mini cursor-pointer">
               <h5 className="text-[10px] font-bold text-slate-700 leading-snug line-clamp-2 mb-1 group-hover/mini:text-[--color-brand-primary] transition-colors">
                  {article.title}
               </h5>
               <span className="text-[8px] text-slate-400 uppercase tracking-wider">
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
    <div className="flex flex-col gap-4 group/section">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         {/* Tall Left */}
         <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group/card flex flex-col h-full">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden mb-4 relative">
               <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105" />
               <div className="absolute top-2 right-2 bg-white/90 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest shadow-sm">
                  3 godz.
               </div>
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-tight mb-2 group-hover/card:text-[--color-brand-primary] transition-colors line-clamp-2">
               {mainArticle.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mb-4">
               {mainArticle.excerpt}
            </p>
            <span className="text-[9px] font-black uppercase tracking-widest mt-auto" style={{ color }}>{specialization.name}</span>
         </div>

         {/* Stack Right */}
         <div className="flex flex-col gap-3">
            {sideArticles.map((article, idx) => (
               <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-100 hover:bg-white hover:shadow-sm transition-all flex items-start gap-3 group/mini">
                  <div className="w-14 h-14 rounded-lg bg-slate-200 shrink-0 overflow-hidden">
                     <img src={`https://source.unsplash.com/random/100x100?stomach,${idx}`} className="w-full h-full object-cover" />
                  </div>
                  <div>
                     <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 mb-1 group-hover/mini:text-[--color-brand-primary] transition-colors">
                        {article.title}
                     </h4>
                     <p className="text-[9px] text-slate-500 line-clamp-1 mb-1 hidden sm:block">{article.excerpt}</p>
                     <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">
                        {idx === 0 ? "2h" : idx === 1 ? "4h" : "1d"}
                     </span>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* Bottom Text List */}
      <div className="bg-slate-50/50 rounded-xl p-3 flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-medium text-slate-600 border border-slate-100/50">
         {listArticles.map((article, idx) => (
            <div key={idx} className="flex items-center gap-2 cursor-pointer hover:text-slate-900 transition-colors">
               <span className="w-1 h-1 rounded-full bg-slate-300"></span>
               <span className="truncate max-w-[200px]">{article.title}</span>
               <span className="text-slate-400 text-[8px] uppercase">[{idx + 2}d]</span>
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
    <div className="flex flex-col gap-4 group/section">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         {/* 2x2 Grid Left */}
         <div className="md:col-span-2 grid grid-cols-2 gap-3">
            {galleryArticles.map((article, idx) => (
               <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 hover:shadow-md transition-all group/card flex flex-col gap-2">
                  <div className="aspect-square w-full rounded-lg overflow-hidden relative">
                     <img src={`https://source.unsplash.com/random/200x200?skin,${idx}`} className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500" />
                     <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                        <span className="text-[8px] font-bold text-white uppercase tracking-wider">{idx === 0 ? "2h" : idx === 1 ? "4h" : idx === 2 ? "1d" : "2d"}</span>
                     </div>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 group-hover/card:text-[--color-brand-primary] transition-colors">
                     {article.title}
                  </h4>
               </div>
            ))}
         </div>

         {/* Tall Right */}
         <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col h-full group/tall hover:bg-white hover:shadow-sm transition-all">
            <div className="aspect-[3/4] w-full rounded-xl overflow-hidden mb-4 shadow-sm">
               <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/tall:scale-105" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-3 mb-3 group-hover/tall:text-[--color-brand-primary] transition-colors">
               {tallArticle.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-4 leading-relaxed mb-4">
               {tallArticle.excerpt}
            </p>
            <span className="text-[9px] font-black uppercase tracking-widest mt-auto text-slate-400">5 godzin temu</span>
         </div>
      </div>

      <button className="w-full py-2 bg-slate-50 rounded-lg border border-slate-100 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:bg-white hover:text-slate-900 hover:shadow-sm transition-all flex items-center justify-center gap-2">
         <span className="w-4 h-4 rounded bg-slate-200 flex items-center justify-center text-[8px] font-serif italic">i</span>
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
    <div className="flex flex-col gap-4 group/section">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Quote Block */}
      <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100 relative overflow-hidden group">
         <Quote className="absolute top-4 left-4 w-8 h-8 text-indigo-200/50" />
         <div className="relative z-10 text-center px-4">
            <span className="text-[9px] font-black uppercase tracking-widest text-indigo-400 mb-3 block">Cytat Tygodnia</span>
            <p className="text-sm md:text-base font-serif italic text-indigo-900 leading-relaxed mb-4">
               "Depresja lekooporna wymaga podejścia multimodalnego - sama farmakoterapia to za mało."
            </p>
            <div className="text-xs font-bold text-indigo-700">— Prof. dr hab. Jan Kowalski, 2026</div>
         </div>
      </div>

      {/* Two Columns */}
      <div className="grid grid-cols-2 gap-4">
         {topArticles.map((article, idx) => (
            <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 hover:shadow-sm transition-all group/card">
               <div className="aspect-video w-full rounded-lg overflow-hidden mb-2 bg-slate-100">
                  <img src={`https://source.unsplash.com/random/200x150?brain,${idx}`} className="w-full h-full object-cover group-hover/card:scale-105 transition-transform" />
               </div>
               <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 mb-1 group-hover/card:text-[--color-brand-primary] transition-colors">
                  {article.title}
               </h4>
               <span className="text-[8px] text-slate-400 uppercase tracking-wider">{idx === 0 ? "2h" : "5h"}</span>
            </div>
         ))}
      </div>

      {/* Middle Row: Mini Articles + Calculator */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         {midArticles.map((article, idx) => (
            <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 hover:border-slate-200 group/mini">
               <h5 className="text-[10px] font-bold text-slate-800 leading-snug line-clamp-2 mb-1 group-hover/mini:text-slate-900">
                  {article.title}
               </h5>
               <span className="text-[8px] text-slate-400 uppercase tracking-wider">{idx === 0 ? "1d" : "2d"}</span>
            </div>
         ))}
         <div className="bg-indigo-600 text-white p-3 rounded-xl flex flex-col justify-center items-center text-center cursor-pointer hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
            <span className="text-[8px] font-black uppercase tracking-widest opacity-80 mb-1">Skala Tygodnia</span>
            <div className="font-bold text-sm mb-1">PHQ-9: Depresja</div>
            <span className="text-[8px] bg-white/20 px-2 py-0.5 rounded-full font-bold">Otwórz</span>
         </div>
      </div>

      {/* Bottom List */}
      <div className="flex flex-wrap gap-3 text-[9px] font-medium text-slate-500 pt-2 border-t border-slate-100">
         {listArticles.map((article, idx) => (
            <span key={idx} className="flex items-center gap-1 hover:text-slate-900 cursor-pointer">
               <span className="w-1 h-1 rounded-full bg-slate-300"></span>
               <span className="truncate max-w-[100px]">{article.title}</span>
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
    <div className="flex flex-col gap-4 group/section">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
           <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1 group-hover/section:text-[--color-brand-primary] transition-colors">
          Wszystkie <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         {/* Data Card */}
         <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 flex flex-col justify-between group">
            <div className="flex items-center gap-2 text-amber-700 mb-4">
               <BarChart3 className="w-4 h-4" />
               <span className="text-[9px] font-black uppercase tracking-widest">Trend Miesiąca</span>
            </div>
            <div className="mb-4">
               <h4 className="font-bold text-amber-950 text-sm mb-3">Otyłość w Polsce</h4>
               <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] text-amber-800 font-mono">
                     <span className="w-8">2020</span>
                     <div className="h-2 bg-amber-200 rounded-full w-[32%]"></div> 32%
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-amber-800 font-mono">
                     <span className="w-8">2023</span>
                     <div className="h-2 bg-amber-300 rounded-full w-[48%]"></div> 48%
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-amber-900 font-bold font-mono">
                     <span className="w-8">2026</span>
                     <div className="h-2 bg-amber-500 rounded-full w-[67%]"></div> 67%
                  </div>
               </div>
            </div>
            <button className="text-[9px] font-bold uppercase tracking-widest text-amber-700 hover:text-amber-900 text-left">
               Pełny raport →
            </button>
         </div>

         {/* Main Article */}
         <div className="bg-white p-4 rounded-2xl border border-slate-100 hover:shadow-md transition-all group/card">
            <div className="aspect-video w-full rounded-lg overflow-hidden mb-3 bg-slate-100">
               <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 mb-2 group-hover/card:text-[--color-brand-primary] transition-colors">
               {mainArticle.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
               {mainArticle.excerpt}
            </p>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">2h temu</span>
         </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
         {gridArticles.map((article, idx) => (
            <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 hover:border-slate-200 group/mini">
               <div className="w-8 h-8 rounded bg-slate-100 mb-2 overflow-hidden">
                  <img src={`https://source.unsplash.com/random/100x100?medical,${idx+10}`} className="w-full h-full object-cover" />
               </div>
               <h5 className="text-[10px] font-bold text-slate-800 leading-snug line-clamp-2 mb-1 group-hover/mini:text-[--color-brand-primary] transition-colors">
                  {article.title}
               </h5>
               <span className="text-[8px] text-slate-400 uppercase tracking-wider">{idx === 0 ? "5h" : idx === 1 ? "1d" : "2d"}</span>
            </div>
         ))}
         
         <div className="flex flex-col gap-2">
            {smallArticles.map((article, idx) => (
               <div key={idx} className="bg-slate-50 px-2 py-1.5 rounded-lg border border-slate-100 truncate hover:bg-white transition-colors cursor-pointer">
                  <span className="text-[9px] font-medium text-slate-600 block truncate">{article.title}</span>
               </div>
            ))}
         </div>
      </div>
    </div>
  );
}