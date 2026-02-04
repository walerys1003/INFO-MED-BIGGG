import { cn } from "@/lib/utils";
import { ArrowRight, Play, FileText, ChevronRight, Activity, Zap, ClipboardList, Brain, HeartPulse } from "lucide-react";
import { Specialization, Article } from "@/lib/data";

interface BentoProps {
  specialization: Specialization;
  articles: Article[];
  heroImage: string;
}

// --- ONCOLOGY: "DOMINANT HERO" ---
export function OncologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const sideArticles = articles.slice(1, 3);
  const bottomArticles = articles.slice(3, 7);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 flex items-center gap-2 group">
          Wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-auto lg:h-[500px]">
        {/* Dominant Hero (3x2) */}
        <div className="lg:col-span-3 lg:row-span-2 relative rounded-3xl overflow-hidden group shadow-lg">
           <img src={heroImage} alt={mainArticle.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
           <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
           <div className="absolute bottom-0 left-0 p-8 md:p-10 max-w-3xl">
              <span className="inline-block px-3 py-1 mb-4 text-[10px] font-black uppercase tracking-widest bg-white/20 backdrop-blur-md text-white rounded-lg border border-white/10">
                {specialization.name}
              </span>
              <h3 className="text-3xl md:text-5xl font-black text-white leading-[1.1] mb-4 drop-shadow-lg">
                {mainArticle.title}
              </h3>
              <p className="text-slate-200 text-lg md:text-xl font-serif line-clamp-3 mb-8 opacity-90 max-w-2xl">
                {mainArticle.excerpt}
              </p>
              <button className="bg-white text-slate-900 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-colors flex items-center gap-2">
                Czytaj Więcej <ArrowRight className="w-4 h-4" />
              </button>
           </div>
        </div>

        {/* Side Stack */}
        <div className="flex flex-col gap-6 h-full justify-between">
           {sideArticles.map((article, idx) => (
             <div key={idx} className="flex-1 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group/card">
                <div className="flex gap-3 mb-3">
                   <div className="w-16 h-16 rounded-lg bg-slate-100 shrink-0 overflow-hidden">
                      <img src={`https://source.unsplash.com/random/100x100?medical,${idx}`} className="w-full h-full object-cover group-hover/card:scale-110 transition-transform" />
                   </div>
                   <h4 className="text-sm font-bold text-slate-900 leading-tight line-clamp-3 group-hover/card:text-[--color-brand-primary] transition-colors">
                     {article.title}
                   </h4>
                </div>
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-50">
                   <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{idx === 0 ? "2h temu" : "5h temu"}</span>
                   <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {bottomArticles.map((article, idx) => (
           <div key={idx} className="bg-white p-4 rounded-xl border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all group/mini">
              <div className="flex items-start gap-3">
                 <div className="w-10 h-10 rounded-md bg-slate-100 shrink-0 overflow-hidden">
                    <img src={`https://source.unsplash.com/random/100x100?doctor,${idx}`} className="w-full h-full object-cover" />
                 </div>
                 <div>
                    <h5 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 group-hover/mini:text-[--color-brand-primary] transition-colors">
                       {article.title}
                    </h5>
                    <span className="text-[9px] text-slate-400 mt-1 block">
                       {idx === 0 ? "3h temu" : idx === 1 ? "1 dzień" : idx === 2 ? "2 dni" : "Tydzień"}
                    </span>
                 </div>
              </div>
           </div>
         ))}
      </div>

      {/* Modules Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         <div className="bg-slate-900 text-white p-5 rounded-xl flex items-center justify-between overflow-hidden relative group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-r from-[--color-brand-primary] to-purple-900 opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative z-10">
               <div className="flex items-center gap-2 mb-1 text-[--color-brand-light]">
                  <Activity className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Raport Specjalny</span>
               </div>
               <h4 className="font-bold text-lg leading-tight">Immunoterapia 2026 - Przełom w leczeniu raka płuca</h4>
            </div>
            <ArrowRight className="w-5 h-5 relative z-10 text-slate-400 group-hover:text-white transition-colors" />
         </div>
         <div className="bg-white border border-slate-200 text-slate-900 p-5 rounded-xl flex items-center justify-between hover:border-[--color-brand-primary] transition-colors cursor-pointer group">
            <div>
               <div className="flex items-center gap-2 mb-1 text-slate-500">
                  <ClipboardList className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Badanie Kliniczne</span>
               </div>
               <h4 className="font-bold text-lg leading-tight">Trial NCT-2026-ONK (Faza III)</h4>
            </div>
            <div className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase group-hover:bg-[--color-brand-primary] group-hover:text-white transition-colors">
               Szczegóły
            </div>
         </div>
      </div>
    </div>
  );
}

// --- NEUROLOGY: "MOSAIC TILES" ---
export function NeurologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0]; // Tall
  const wideArticle = articles[1]; // Wide
  const gridArticles = articles.slice(2, 5); // 3 small
  
  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 flex items-center gap-2 group">
          Wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         {/* Tall Card (Left) */}
         <div className="lg:row-span-2 relative h-full min-h-[400px] rounded-3xl overflow-hidden group shadow-md hover:shadow-xl transition-all">
            <img src={heroImage} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6">
               <span className="bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded mb-3 inline-block">
                 Wywiad
               </span>
               <h3 className="text-xl font-black text-white leading-tight mb-2">
                 {mainArticle.title}
               </h3>
               <p className="text-slate-300 text-sm line-clamp-3 mb-4">{mainArticle.excerpt}</p>
               <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block border-t border-white/10 pt-3">
                 3 godz. temu
               </span>
            </div>
         </div>

         {/* Wide Article (Top Right) */}
         <div className="lg:col-span-3 bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm flex flex-col md:flex-row group h-auto md:h-64">
            <div className="md:w-1/2 relative overflow-hidden">
               <img src="/images/hero-neurology.jpg" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur px-2.5 py-1 rounded text-[9px] font-black uppercase tracking-widest" style={{ color }}>
                    {specialization.name}
                  </span>
               </div>
            </div>
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
               <h3 className="text-2xl font-bold text-slate-900 leading-tight mb-3 group-hover:text-[--color-brand-primary] transition-colors">
                 {wideArticle.title}
               </h3>
               <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-3">
                 {wideArticle.excerpt}
               </p>
               <div className="mt-auto flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-900">
                  Czytaj <ArrowRight className="w-3 h-3" />
               </div>
            </div>
         </div>

         {/* Small Grid (Middle Right) */}
         {gridArticles.map((article, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 hover:shadow-md transition-all group/small h-40 flex flex-col justify-between">
               <div>
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                   {idx === 0 ? "2h" : idx === 1 ? "5h" : "1d"}
                 </span>
                 <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-3 group-hover/small:text-[--color-brand-primary] transition-colors">
                   {article.title}
                 </h4>
               </div>
               <div className="w-6 h-1 rounded-full bg-slate-100 mt-2" style={{ backgroundColor: idx === 0 ? color : undefined }}></div>
            </div>
         ))}

         {/* Quiz Module (Bottom Right - Full Width of Grid) */}
         <div className="lg:col-span-3 bg-indigo-50 rounded-2xl p-6 border border-indigo-100 flex items-center justify-between group cursor-pointer relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-200/50 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <div className="flex items-center gap-4 relative z-10">
               <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-sm">
                  <Brain className="w-6 h-6" />
               </div>
               <div>
                  <h4 className="text-lg font-black text-indigo-900 leading-none mb-1">Quiz Diagnostyczny</h4>
                  <p className="text-indigo-600/80 text-xs font-medium">Sprawdź swoją wiedzę o SM - 10 pytań</p>
               </div>
            </div>
            <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 z-10">
               Rozpocznij
            </button>
         </div>

         {/* Text List Footer */}
         <div className="lg:col-span-4 bg-slate-50 rounded-xl p-4 flex flex-wrap gap-4 text-xs font-medium text-slate-500 border border-slate-100">
            <div className="flex items-center gap-2">
               <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
               Nowe terapie w migrenie przewlekłej
               <span className="text-slate-300 ml-1">[2d]</span>
            </div>
            <div className="w-px h-4 bg-slate-200 hidden md:block"></div>
            <div className="flex items-center gap-2">
               <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
               Neuroplastyczność po udarze
               <span className="text-slate-300 ml-1">[3d]</span>
            </div>
            <div className="w-px h-4 bg-slate-200 hidden md:block"></div>
            <div className="flex items-center gap-2">
               <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
               Biomarkery w chorobie Alzheimera
               <span className="text-slate-300 ml-1">[5d]</span>
            </div>
         </div>
      </div>
    </div>
  );
}

// --- CARDIOLOGY: "FEATURED + GRID" ---
export function CardiologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const gridArticles = articles.slice(0, 3);
  const stackArticles = articles.slice(3, 5);

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 flex items-center gap-2 group">
          Wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {/* Featured Video - Full Width */}
      <div className="relative w-full aspect-[21/9] md:aspect-[24/9] rounded-3xl overflow-hidden group cursor-pointer shadow-lg">
         <img src={heroImage} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
         <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors"></div>
         <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 text-white shadow-2xl group-hover:scale-110 transition-transform duration-300">
               <Play className="w-6 h-6 md:w-8 md:h-8 fill-current ml-1" />
            </div>
         </div>
         <div className="absolute bottom-6 left-6 md:left-10 right-6">
            <span className="bg-red-600 text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded mb-2 inline-block">
               Wideo
            </span>
            <h3 className="text-xl md:text-3xl font-bold text-white leading-tight">
               Konferencja Biomechanika Przyszłości - Nowe Metody Ablacji | Łódź 2026
            </h3>
            <span className="text-xs text-white/70 font-mono mt-2 block">Czas trwania: 45 min</span>
         </div>
      </div>

      {/* Grid of Articles (4 Columns: 3 Normal + 1 Stacked) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
         {/* First 3 Cards */}
         {gridArticles.map((article, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-100 hover:border-red-100 hover:shadow-md transition-all group/card">
               <div className="rounded-lg bg-slate-100 overflow-hidden mb-3 aspect-video">
                  <img src={`https://source.unsplash.com/random/200x200?heart,${idx}`} className="w-full h-full object-cover" />
               </div>
               <h4 className="text-xs md:text-sm font-bold text-slate-900 leading-snug line-clamp-3 group-hover/card:text-red-700 transition-colors">
                  {article.title}
               </h4>
               <span className="text-[9px] text-slate-400 uppercase tracking-wider mt-2 block">
                  {idx === 0 ? "2h" : idx === 1 ? "5h" : "1d"}
               </span>
            </div>
         ))}

         {/* Stacked Column (2 Items) */}
         <div className="flex flex-col gap-4">
            {stackArticles.map((article, idx) => (
               <div key={idx} className="flex-1 bg-white p-3 rounded-2xl border border-slate-100 hover:border-red-100 hover:shadow-sm transition-all flex items-center gap-3 group/stack">
                  <div className="w-12 h-12 rounded-lg bg-slate-100 shrink-0 overflow-hidden">
                     <img src={`https://source.unsplash.com/random/100x100?ekg,${idx}`} className="w-full h-full object-cover" />
                  </div>
                  <div>
                     <h4 className="text-[10px] font-bold text-slate-900 leading-tight line-clamp-2 group-hover/stack:text-red-700 transition-colors">
                        {article.title}
                     </h4>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* Bottom Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-center gap-6">
            <div className="shrink-0">
               <div className="w-16 h-16 rounded-full border-4 border-slate-200 border-t-red-500 border-r-red-500 flex items-center justify-center text-xs font-black text-slate-900">
                  78%
               </div>
            </div>
            <div>
               <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">Statystyka Tygodnia</h4>
               <p className="text-sm text-slate-600 font-medium">Skuteczność ablacji FA w nowym protokole</p>
            </div>
         </div>

         <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-center">
            <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-3 flex items-center gap-2">
               <ClipboardList className="w-4 h-4 text-red-500" /> Wytyczne ESC 2026 Update
            </h4>
            <ul className="text-xs text-slate-600 space-y-1.5 font-medium mb-4">
               <li>• Niewydolność serca (HFpEF)</li>
               <li>• Nadciśnienie tętnicze oporne</li>
               <li>• Migotanie przedsionków</li>
            </ul>
            <button className="text-[10px] font-black uppercase tracking-widest text-red-600 hover:text-red-700 text-left">
               Pobierz PDF →
            </button>
         </div>
      </div>
    </div>
  );
}

// --- DIABETOLOGY: "MAGAZINE SPREAD" ---
export function DiabetologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const coverStory = articles[0];
  const dominantText = articles[1];
  const miniGrid = articles.slice(2, 7);

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 flex items-center gap-2 group">
          Wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Cover Story */}
         <div className="flex flex-col gap-4 group cursor-pointer">
            <div className="aspect-square w-full rounded-3xl overflow-hidden relative shadow-lg">
               <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute top-6 left-6">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm">
                    Diabetologia
                  </span>
               </div>
            </div>
            <div>
               <h3 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight mb-3 group-hover:text-orange-600 transition-colors">
                 {coverStory.title}
               </h3>
               <p className="text-slate-500 text-base leading-relaxed line-clamp-3 mb-4">
                 {coverStory.excerpt}
               </p>
               <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-900">
                  Czytaj Więcej <ArrowRight className="w-3 h-3" />
               </div>
            </div>
         </div>

         {/* Text Dominant Column */}
         <div className="flex flex-col h-full">
            <div className="bg-orange-50/50 p-8 rounded-3xl border border-orange-100 h-full flex flex-col justify-between group cursor-pointer hover:bg-orange-50 transition-colors">
               <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-orange-600 mb-4 block">
                    Raport Kliniczny
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight mb-4">
                    {dominantText.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    Szczegółowa analiza skuteczności nowych agonistów GLP-1 w prewencji powikłań sercowo-naczyniowych u pacjentów z wieloletnią cukrzycą typu 2. Wyniki 5-letniej obserwacji.
                  </p>
               </div>
               
               <div className="mt-auto">
                  <div className="rounded-xl overflow-hidden aspect-video w-full mb-4 bg-white shadow-sm border border-orange-100">
                     <img src="/images/news-diabetes.jpg" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                  <span className="text-xs text-slate-400 font-bold uppercase">2 godziny temu</span>
               </div>
            </div>
         </div>
      </div>

      {/* Mini Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 border-t border-b border-slate-100 py-6">
         {miniGrid.map((article, idx) => (
            <div key={idx} className="group/mini cursor-pointer p-2 rounded-lg hover:bg-slate-50 transition-colors">
               <h5 className="text-xs font-bold text-slate-700 leading-snug line-clamp-2 mb-2 group-hover/mini:text-orange-600 transition-colors">
                 {article.title}
               </h5>
               <span className="text-[9px] text-slate-400 uppercase tracking-widest">
                 {idx === 0 ? "3h" : idx === 1 ? "6h" : idx === 2 ? "1d" : idx === 3 ? "2d" : "4d"}
               </span>
            </div>
         ))}
      </div>

      {/* Refund List Module */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-slate-200">
         <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-full text-orange-400">
               <FileText className="w-6 h-6" />
            </div>
            <div>
               <h4 className="font-bold uppercase tracking-wider text-sm mb-1">Nowe leki w refundacji (Luty 2026)</h4>
               <p className="text-xs text-slate-400 font-mono">Tirzepatyd 5mg │ Semaglutyd 14mg │ Empagliflozyna 25mg</p>
            </div>
         </div>
         <button className="bg-orange-500 text-white px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-orange-600 transition-colors shadow-lg shadow-orange-900/20 whitespace-nowrap">
            Sprawdź Listę
         </button>
      </div>
    </div>
  );
}