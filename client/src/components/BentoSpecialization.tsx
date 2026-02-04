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

// --- CARDIOLOGY: "CLINICAL MOSAIC" ---
export function CardiologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainArticle = articles[0];
  const sideArticles = articles.slice(1, 4); // 3 articles for side stack
  const bottomArticles = articles.slice(4, 7); // 3 articles for bottom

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

      <div className="flex-1 flex flex-col gap-5">
         
         {/* Top Section: Hero Split */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Left: Main Hero Card */}
            <div className="relative rounded-2xl overflow-hidden group shadow-md min-h-[300px] md:min-h-[380px]">
               <img src={heroImage} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute inset-0 bg-gradient-to-t from-red-900/90 via-red-900/20 to-transparent mix-blend-multiply"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
               
               <div className="absolute top-4 left-4">
                   <div className="flex items-center gap-2">
                       <span className="bg-red-600 text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded shadow-sm flex items-center gap-1.5">
                         <Activity className="w-3 h-3" /> Raport
                       </span>
                       <span className="bg-black/30 backdrop-blur text-white text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded border border-white/20">
                         3 min czytania
                       </span>
                   </div>
               </div>

               <div className="absolute bottom-0 left-0 p-5 w-full">
                  <h3 className="text-xl font-black text-white leading-tight mb-2 drop-shadow-md">
                    {mainArticle.title}
                  </h3>
                  <p className="text-red-100 text-xs font-medium line-clamp-2 mb-4 opacity-90">
                    {mainArticle.excerpt}
                  </p>
                  
                  {/* Author / Interactive Element */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                              <HeartPulse className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-[9px] font-bold text-white uppercase tracking-wider">Kardio-Panel</span>
                      </div>
                      <button className="bg-white text-red-900 rounded-full w-8 h-8 flex items-center justify-center hover:scale-110 transition-transform">
                          <ArrowRight className="w-4 h-4" />
                      </button>
                  </div>
               </div>
            </div>

            {/* Right: Dense Side Stack */}
            <div className="flex flex-col gap-3">
               
               {/* Video Module (Compact) */}
               <div className="bg-slate-900 rounded-xl p-3 flex items-center gap-4 relative overflow-hidden group/video cursor-pointer h-20">
                   <div className="absolute inset-0 opacity-20">
                       <img src="https://source.unsplash.com/random/200x100?surgery" className="w-full h-full object-cover grayscale" />
                   </div>
                   <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center shrink-0 relative z-10 group-hover/video:scale-110 transition-transform">
                       <Play className="w-4 h-4 text-white fill-current ml-0.5" />
                   </div>
                   <div className="relative z-10">
                       <span className="text-[8px] font-black uppercase tracking-widest text-red-400 block mb-0.5">Wideo Chirurgia</span>
                       <h4 className="text-[10px] font-bold text-white leading-tight line-clamp-2">Nowa metoda ablacji hybrydowej (4 min)</h4>
                   </div>
               </div>

               {/* List of 3 Articles */}
               <div className="flex-1 bg-white rounded-xl border border-slate-100 overflow-hidden flex flex-col">
                   {sideArticles.map((article, idx) => (
                       <div key={idx} className="flex-1 p-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer group/item flex items-start gap-3">
                           <div className="w-16 h-12 rounded bg-slate-100 shrink-0 overflow-hidden">
                               <img src={`https://source.unsplash.com/random/100x100?heart,${idx}`} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform" />
                           </div>
                           <div className="min-w-0">
                               <h5 className="text-[10px] font-bold text-slate-800 leading-snug line-clamp-2 group-hover/item:text-red-700 transition-colors mb-1">
                                   {article.title}
                               </h5>
                               <span className="text-[8px] text-slate-400 font-medium flex items-center gap-1">
                                   <Clock className="w-2.5 h-2.5" /> {idx === 0 ? "2h" : idx === 1 ? "4h" : "1d"}
                               </span>
                           </div>
                       </div>
                   ))}
               </div>

            </div>
         </div>

         {/* Bottom Section: 3-Col Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
             {bottomArticles.map((article, idx) => (
                 <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 hover:shadow-md hover:border-red-100 transition-all group/mini">
                     <div className="flex items-center gap-2 mb-2">
                         <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-red-500' : 'bg-slate-300'}`}></span>
                         <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                             {idx === 0 ? "Wytyczne" : idx === 1 ? "Farmakologia" : "Konferencja"}
                         </span>
                     </div>
                     <h4 className="text-[10px] font-bold text-slate-900 leading-snug line-clamp-2 group-hover/mini:text-red-700 transition-colors">
                         {article.title}
                     </h4>
                 </div>
             ))}
         </div>

      </div>
    </div>
  );
}

// --- DIABETOLOGY: "DATA DENSE GRID" ---
export function DiabetologyBento({ specialization, articles, heroImage }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const mainFeature = articles[0];
  const listItems = articles.slice(1, 5); // 4 items for dense list
  const statItem = articles[5];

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

      <div className="flex-1 flex flex-col gap-4">
         
         {/* Top Row: Hero (2/3) + Stat Card (1/3) */}
         <div className="flex flex-col md:flex-row gap-4">
             {/* Main Hero - Horizontal */}
             <div className="md:w-2/3 bg-orange-50 rounded-2xl p-4 flex flex-col justify-between border border-orange-100 group cursor-pointer hover:bg-orange-100/50 transition-colors relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-orange-200/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
                 
                 <div className="flex items-start justify-between mb-3 relative z-10">
                     <span className="inline-block px-2 py-1 bg-white/80 backdrop-blur text-orange-600 text-[9px] font-black uppercase tracking-widest rounded-md shadow-sm">
                        Technologie
                     </span>
                     <ArrowRight className="w-4 h-4 text-orange-400 group-hover:text-orange-600 transition-colors" />
                 </div>
                 
                 <div className="flex gap-4 items-center relative z-10">
                     <div className="w-20 h-20 rounded-xl bg-white shadow-sm shrink-0 overflow-hidden p-1">
                        <img src={heroImage} className="w-full h-full object-cover rounded-lg" />
                     </div>
                     <div>
                        <h3 className="text-sm font-black text-slate-900 leading-snug mb-1 group-hover:text-orange-700 transition-colors">
                          {mainFeature.title}
                        </h3>
                        <p className="text-[10px] text-slate-600 leading-relaxed line-clamp-2">
                          {mainFeature.excerpt}
                        </p>
                     </div>
                 </div>
             </div>

             {/* Stat/Data Module */}
             <div className="md:w-1/3 bg-slate-900 rounded-2xl p-4 flex flex-col justify-between text-white relative overflow-hidden group/stat">
                 <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent"></div>
                 <div>
                    <div className="flex items-center gap-1.5 text-orange-400 mb-1">
                       <TrendingUp className="w-3 h-3" />
                       <span className="text-[8px] font-black uppercase tracking-widest">Refundacja</span>
                    </div>
                    <div className="text-2xl font-black mb-0.5">75%</div>
                    <p className="text-[9px] text-slate-400 leading-tight">Zniżki na pompy insulinowe nowej generacji od 1 marca.</p>
                 </div>
                 <div className="h-1 w-full bg-slate-800 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-orange-500 w-3/4"></div>
                 </div>
             </div>
         </div>

         {/* Middle Section: Dense Grid of 4 */}
         <div className="grid grid-cols-2 gap-3">
             {listItems.map((article, idx) => (
                 <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 hover:shadow-sm hover:border-orange-100 transition-all group/grid h-24 flex flex-col justify-between">
                     <div className="flex justify-between items-start">
                         <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block">
                            {idx % 2 === 0 ? "Badania" : "Dieta"}
                         </span>
                         {idx === 0 && <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>}
                     </div>
                     <h4 className="text-[10px] font-bold text-slate-900 leading-snug line-clamp-2 group-hover/grid:text-orange-600 transition-colors">
                        {article.title}
                     </h4>
                 </div>
             ))}
         </div>

         {/* Bottom Footer Strip */}
         <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-4">
             <div className="flex items-center gap-3 overflow-hidden">
                 <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                    <ClipboardList className="w-4 h-4" />
                 </div>
                 <div className="min-w-0">
                    <h4 className="text-[10px] font-bold text-slate-900 truncate">Nowe wytyczne PTD 2026</h4>
                    <p className="text-[8px] text-slate-500 truncate">Aktualizacja standardów leczenia stopy cukrzycowej</p>
                 </div>
             </div>
             <button className="text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-orange-600 transition-colors whitespace-nowrap">
                Pobierz PDF
             </button>
         </div>

      </div>
    </div>
  );
}