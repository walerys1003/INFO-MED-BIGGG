import { cn } from "@/lib/utils";
import { ArrowRight, Play, FileText, ChevronRight, Activity, Zap, ClipboardList, Brain, HeartPulse, Clock, TrendingUp, User, Microscope } from "lucide-react";
import { Specialization, Article } from "@/lib/data";

interface BentoProps {
  specialization: Specialization;
  articles: Article[];
  heroImage: string;
}

// --- ONCOLOGY: "DENSE DASHBOARD" ---
// A complex, information-rich layout for the left side
export function OncologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const listArticles = articles.slice(1, 5); // 4 articles for side list
  const bottomArticles = articles.slice(5, 8); // 3 articles for bottom

  return (
    <div className="flex flex-col gap-5 h-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 flex items-center gap-2 group transition-colors hover:text-[--color-brand-primary]">
          Zobacz wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <div className="flex-1 flex flex-col gap-5">
        
        {/* Top Section: Hero + Dense List */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
           
           {/* Hero Card (3 cols) */}
           <div className="md:col-span-3 relative rounded-2xl overflow-hidden group shadow-md min-h-[320px]">
              <img src={heroImage} alt={mainArticle.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              
              <div className="absolute top-4 left-4">
                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-rose-600/90 backdrop-blur-md text-white rounded-md text-[9px] font-black uppercase tracking-widest shadow-sm">
                   <Activity className="w-3 h-3" /> Breaking
                 </span>
              </div>

              <div className="absolute bottom-0 left-0 p-6 w-full">
                 <h3 className="text-xl md:text-2xl font-black text-white leading-tight mb-3 drop-shadow-sm line-clamp-3">
                   {mainArticle.title}
                 </h3>
                 <p className="text-slate-200 text-xs md:text-sm font-medium line-clamp-2 mb-4 opacity-90 max-w-[90%]">
                   {mainArticle.excerpt}
                 </p>
                 <button className="bg-white/10 hover:bg-white text-white hover:text-rose-900 border border-white/30 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2 backdrop-blur-sm">
                   Czytaj raport <ArrowRight className="w-3 h-3" />
                 </button>
              </div>
           </div>

           {/* Side Dense List (2 cols) */}
           <div className="md:col-span-2 flex flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                 <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Najnowsze doniesienia</span>
                 <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
              </div>
              
              <div className="flex flex-col gap-2.5 h-full overflow-y-auto pr-1">
                 {listArticles.map((article, idx) => (
                    <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 hover:border-rose-100 hover:shadow-sm transition-all group/item cursor-pointer flex gap-3 items-start">
                       <span className="text-[9px] font-bold text-slate-300 mt-0.5 w-3">{idx + 1}</span>
                       <div>
                          <h4 className="text-xs font-bold text-slate-800 leading-snug line-clamp-2 group-hover/item:text-rose-700 transition-colors mb-1.5">
                             {article.title}
                          </h4>
                          <div className="flex items-center gap-2 text-[8px] text-slate-400 uppercase font-medium">
                             <Clock className="w-2.5 h-2.5" />
                             {idx === 0 ? "15 min" : idx === 1 ? "45 min" : idx === 2 ? "2h" : "4h"}
                          </div>
                       </div>
                    </div>
                 ))}
                 
                 <div className="mt-auto bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-center gap-2 text-[9px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:bg-slate-100 hover:text-slate-800 transition-colors">
                    <ClipboardList className="w-3 h-3" /> Archiwum badań
                 </div>
              </div>
           </div>
        </div>

        {/* Bottom Section: 3 Columns Modules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           {/* Module 1: Stat */}
           <div className="bg-rose-50 rounded-xl p-4 border border-rose-100 flex flex-col justify-between group/stat">
              <div className="flex items-center gap-2 text-rose-700 mb-2">
                 <TrendingUp className="w-4 h-4" />
                 <span className="text-[9px] font-black uppercase tracking-widest">Wzrost skuteczności</span>
              </div>
              <div className="text-2xl font-black text-rose-900 mb-1">+24%</div>
              <p className="text-[9px] text-rose-800/80 font-medium leading-tight">
                 Wskaźnik przeżyć 5-letnich w terapii CAR-T dla chłoniaków.
              </p>
           </div>

           {/* Module 2: Article Card */}
           <div className="bg-white rounded-xl p-4 border border-slate-100 hover:shadow-md transition-all group/card">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Wywiad Tygodnia</h5>
              <div className="flex items-start gap-3">
                 <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                    <img src="https://source.unsplash.com/random/100x100?doctor,woman" className="w-full h-full object-cover" />
                 </div>
                 <div>
                    <h4 className="text-xs font-bold text-slate-900 leading-snug mb-1 group-hover/card:text-rose-700 transition-colors">
                       Prof. Kowalska o markerach
                    </h4>
                    <span className="text-[8px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 font-bold uppercase">Czytaj</span>
                 </div>
              </div>
           </div>

           {/* Module 3: Clinical Trial */}
           <div className="bg-slate-900 text-white rounded-xl p-4 flex flex-col justify-between relative overflow-hidden group/trial cursor-pointer">
              <div className="absolute top-0 right-0 w-16 h-16 bg-rose-500 blur-[30px] opacity-20 group-hover/trial:opacity-40 transition-opacity"></div>
              <div className="flex items-center gap-2 mb-2 relative z-10">
                 <Microscope className="w-3 h-3 text-rose-400" />
                 <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Rekrutacja</span>
              </div>
              <h4 className="text-xs font-bold leading-snug relative z-10 group-hover/trial:underline decoration-rose-500 underline-offset-2">
                 Badanie kliniczne fazy III: Nowy inhibitor KRAS
              </h4>
           </div>
        </div>

      </div>
    </div>
  );
}

// --- NEUROLOGY: "VISUAL STREAM" ---
// A visually distinct, asymmetric layout for the right side
export function NeurologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const featureArticle = articles[0]; // Tall left
  const topList = articles.slice(1, 3); // Top right
  const gridList = articles.slice(3, 7); // Bottom grid 2x2

  return (
    <div className="flex flex-col gap-5 h-full">
       <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 flex items-center gap-2 group transition-colors hover:text-[--color-brand-primary]">
          Zobacz wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5">
         
         {/* Left Column: Tall Feature Card */}
         <div className="relative rounded-2xl overflow-hidden group shadow-md min-h-[400px]">
            <img src={heroImage} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/90 via-indigo-900/40 to-transparent mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            
            <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
               <span className="bg-indigo-500/90 backdrop-blur text-white px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-widest shadow-sm">
                 Temat Numeru
               </span>
               <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center border border-white/20">
                  <Brain className="w-4 h-4 text-white" />
               </div>
            </div>

            <div className="absolute bottom-0 left-0 p-6">
               <h3 className="text-xl font-black text-white leading-tight mb-3">
                 {featureArticle.title}
               </h3>
               <p className="text-indigo-100 text-xs font-medium line-clamp-4 mb-5 leading-relaxed opacity-90">
                 {featureArticle.excerpt}
               </p>
               
               <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-8 h-8 rounded-full bg-indigo-500 border-2 border-indigo-300 overflow-hidden">
                     <img src="https://source.unsplash.com/random/100x100?professor" className="w-full h-full object-cover" />
                  </div>
                  <div>
                     <span className="text-[8px] text-indigo-200 uppercase tracking-wider block">Autor</span>
                     <span className="text-[10px] font-bold text-white">Dr hab. Nowak</span>
                  </div>
               </div>
            </div>
         </div>

         {/* Right Column: Complex Stack */}
         <div className="flex flex-col gap-4">
            
            {/* Top: 2 Medium Cards */}
            <div className="grid grid-cols-2 gap-3 h-40">
               {topList.map((article, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 hover:shadow-md transition-all group/mini flex flex-col justify-between relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-12 h-12 bg-indigo-50 rounded-bl-full -mr-2 -mt-2 transition-transform group-hover/mini:scale-150 duration-500"></div>
                     <div className="relative z-10">
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">{idx === 0 ? "Diagnostyka" : "Terapia"}</span>
                        <h4 className="text-[10px] md:text-xs font-bold text-slate-900 leading-snug line-clamp-3 group-hover/mini:text-indigo-700 transition-colors">
                           {article.title}
                        </h4>
                     </div>
                     <span className="text-[8px] text-indigo-400 font-bold self-end relative z-10 flex items-center gap-1">
                        Czytaj <ChevronRight className="w-2 h-2" />
                     </span>
                  </div>
               ))}
            </div>

            {/* Middle: Interactive Quiz Strip */}
            <div className="bg-indigo-600 rounded-xl p-3 flex items-center justify-between text-white shadow-lg shadow-indigo-200 group/quiz cursor-pointer hover:bg-indigo-700 transition-colors">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                     <Zap className="w-4 h-4 text-yellow-300 fill-current" />
                  </div>
                  <div>
                     <h4 className="text-xs font-bold leading-none mb-0.5">Quiz: Neuroplastyczność</h4>
                     <p className="text-[8px] text-indigo-200 font-medium">Sprawdź swoją wiedzę (5 pytań)</p>
                  </div>
               </div>
               <ArrowRight className="w-4 h-4 opacity-70 group-hover/quiz:opacity-100 group-hover/quiz:translate-x-1 transition-all" />
            </div>

            {/* Bottom: Dense List 2x2 or Stack */}
            <div className="flex-1 bg-slate-50 rounded-xl p-1 border border-slate-100 grid grid-rows-2 gap-px overflow-hidden">
               {gridList.slice(0, 2).map((article, idx) => (
                  <div key={idx} className="bg-white p-3 hover:bg-slate-50 transition-colors cursor-pointer group/list flex items-center gap-3">
                     <div className="w-10 h-10 rounded-md bg-slate-100 shrink-0 overflow-hidden">
                        <img src={`https://source.unsplash.com/random/100x100?brain,${idx}`} className="w-full h-full object-cover group-hover/list:scale-110 transition-transform" />
                     </div>
                     <div className="min-w-0">
                        <h5 className="text-[10px] font-bold text-slate-800 leading-snug truncate group-hover/list:text-indigo-600 transition-colors">
                           {article.title}
                        </h5>
                        <div className="flex items-center gap-2 mt-1">
                           <span className="text-[8px] px-1.5 py-0.5 bg-slate-100 rounded text-slate-500 font-medium">{idx === 0 ? "SM" : "Alzheimer"}</span>
                           <span className="text-[8px] text-slate-300">2h temu</span>
                        </div>
                     </div>
                  </div>
               ))}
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