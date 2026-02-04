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
    <div className="flex flex-col gap-6 h-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-2 group transition-colors hover:text-[--color-brand-primary]">
          Zobacz wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        
        {/* Top Section: Hero + Dense List */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
           
           {/* Hero Card (3 cols) */}
           <div className="md:col-span-3 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-xl transition-all min-h-[360px]">
              <img src={heroImage} alt={mainArticle.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
              
              <div className="absolute top-5 left-5">
                 <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 text-white rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg shadow-rose-900/20">
                   <Activity className="w-3 h-3" /> Breaking
                 </span>
              </div>

              <div className="absolute bottom-0 left-0 p-8 w-full">
                 <h3 className="text-2xl md:text-3xl font-black text-white leading-[1.1] mb-3 drop-shadow-sm line-clamp-3 tracking-tight">
                   {mainArticle.title}
                 </h3>
                 <p className="text-slate-200 text-sm font-medium line-clamp-2 mb-5 opacity-90 max-w-[90%] leading-relaxed">
                   {mainArticle.excerpt}
                 </p>
                 <button className="bg-white/10 hover:bg-white text-white hover:text-rose-900 border border-white/30 px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 backdrop-blur-md">
                   Czytaj raport <ArrowRight className="w-3 h-3" />
                 </button>
              </div>
           </div>

           {/* Side Dense List (2 cols) */}
           <div className="md:col-span-2 flex flex-col gap-4">
              <div className="flex items-center justify-between px-1">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Najnowsze doniesienia</span>
                 <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
              </div>
              
              <div className="flex flex-col gap-3 h-full pr-1">
                 {listArticles.map((article, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-100 hover:border-rose-100 hover:shadow-md transition-all group/item cursor-pointer flex gap-3 items-start">
                       <span className="text-[10px] font-bold text-slate-300 mt-0.5 w-4">{idx + 1}</span>
                       <div>
                          <h4 className="text-xs font-bold text-slate-800 leading-snug line-clamp-2 group-hover/item:text-rose-700 transition-colors mb-1.5">
                             {article.title}
                          </h4>
                          <div className="flex items-center gap-2 text-[9px] text-slate-400 uppercase font-medium">
                             <Clock className="w-3 h-3" />
                             {idx === 0 ? "15 min" : idx === 1 ? "45 min" : idx === 2 ? "2h" : "4h"}
                          </div>
                       </div>
                    </div>
                 ))}
                 
                 <div className="mt-auto bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 cursor-pointer hover:bg-white hover:text-slate-900 transition-colors hover:shadow-sm">
                    <ClipboardList className="w-3 h-3" /> Archiwum badań
                 </div>
              </div>
           </div>
        </div>

        {/* Bottom Section: 3 Columns Modules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {/* Module 1: Stat */}
           <div className="bg-rose-50 rounded-3xl p-5 border border-rose-100 flex flex-col justify-between group/stat hover:bg-rose-100/50 transition-colors">
              <div className="flex items-center gap-2 text-rose-700 mb-3">
                 <TrendingUp className="w-4 h-4" />
                 <span className="text-[9px] font-black uppercase tracking-widest">Wzrost skuteczności</span>
              </div>
              <div className="text-3xl font-black text-rose-900 mb-1 tracking-tight">+24%</div>
              <p className="text-[10px] text-rose-800/80 font-medium leading-snug">
                 Wskaźnik przeżyć 5-letnich w terapii CAR-T dla chłoniaków.
              </p>
           </div>

           {/* Module 2: Article Card */}
           <div className="bg-white rounded-3xl p-5 border border-slate-100 hover:shadow-lg transition-all group/card flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                 <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                    <img src="https://source.unsplash.com/random/100x100?doctor,woman" className="w-full h-full object-cover" />
                 </div>
                 <div>
                    <h5 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Wywiad Tygodnia</h5>
                    <span className="text-[10px] font-bold text-slate-900">Prof. Kowalska</span>
                 </div>
              </div>
              <h4 className="text-xs font-bold text-slate-900 leading-snug mb-3 group-hover/card:text-rose-700 transition-colors">
                 "Biomarkery zmieniają wszystko w diagnostyce wczesnej."
              </h4>
              <button className="text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 text-left transition-colors flex items-center gap-1">
                 Czytaj <ArrowRight className="w-3 h-3" />
              </button>
           </div>

           {/* Module 3: Clinical Trial */}
           <div className="bg-slate-900 text-white rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden group/trial cursor-pointer shadow-lg">
              <div className="absolute top-0 right-0 w-24 h-24 bg-rose-600 blur-[50px] opacity-20 group-hover/trial:opacity-40 transition-opacity"></div>
              <div className="flex items-center gap-2 mb-3 relative z-10">
                 <div className="p-1.5 bg-white/10 rounded-lg backdrop-blur-sm">
                    <Microscope className="w-3 h-3 text-rose-400" />
                 </div>
                 <span className="text-[9px] font-black uppercase tracking-widest text-slate-300">Rekrutacja</span>
              </div>
              <h4 className="text-xs font-bold leading-snug relative z-10 group-hover/trial:text-rose-200 transition-colors">
                 Badanie kliniczne fazy III: Nowy inhibitor KRAS (Nabór otwarty)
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
    <div className="flex flex-col gap-6 h-full">
       <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-2 group transition-colors hover:text-[--color-brand-primary]">
          Zobacz wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
         
         {/* Left Column: Tall Feature Card */}
         <div className="relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-xl transition-all min-h-[420px]">
            <img src={heroImage} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/90 via-indigo-900/30 to-transparent mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            <div className="absolute top-5 left-5 right-5 flex justify-between items-start">
               <span className="bg-indigo-600/90 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg">
                 Temat Numeru
               </span>
               <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Brain className="w-4 h-4 text-white" />
               </div>
            </div>

            <div className="absolute bottom-0 left-0 p-8">
               <h3 className="text-2xl font-black text-white leading-tight mb-4 tracking-tight drop-shadow-sm">
                 {featureArticle.title}
               </h3>
               <p className="text-indigo-100 text-sm font-medium line-clamp-4 mb-6 leading-relaxed opacity-90">
                 {featureArticle.excerpt}
               </p>
               
               <div className="flex items-center gap-3 pt-5 border-t border-white/10">
                  <div className="w-9 h-9 rounded-full bg-indigo-500 border-2 border-indigo-300 overflow-hidden shadow-sm">
                     <img src="https://source.unsplash.com/random/100x100?professor" className="w-full h-full object-cover" />
                  </div>
                  <div>
                     <span className="text-[9px] text-indigo-200 uppercase tracking-wider block font-bold">Autor</span>
                     <span className="text-[11px] font-bold text-white">Dr hab. Nowak</span>
                  </div>
               </div>
            </div>
         </div>

         {/* Right Column: Complex Stack */}
         <div className="flex flex-col gap-4">
            
            {/* Top: 2 Medium Cards */}
            <div className="grid grid-cols-2 gap-4 h-40">
               {topList.map((article, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-3xl border border-slate-100 hover:shadow-lg transition-all group/mini flex flex-col justify-between relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-50 rounded-bl-[2rem] -mr-4 -mt-4 transition-transform group-hover/mini:scale-150 duration-500"></div>
                     <div className="relative z-10">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider mb-2 block">{idx === 0 ? "Diagnostyka" : "Terapia"}</span>
                        <h4 className="text-[11px] font-bold text-slate-900 leading-snug line-clamp-3 group-hover/mini:text-indigo-700 transition-colors">
                           {article.title}
                        </h4>
                     </div>
                     <span className="text-[9px] text-indigo-500 font-bold self-end relative z-10 flex items-center gap-1 group-hover/mini:translate-x-1 transition-transform">
                        <ChevronRight className="w-3 h-3" />
                     </span>
                  </div>
               ))}
            </div>

            {/* Middle: Interactive Quiz Strip */}
            <div className="bg-indigo-600 rounded-3xl p-4 flex items-center justify-between text-white shadow-lg shadow-indigo-200 group/quiz cursor-pointer hover:bg-indigo-700 transition-colors">
               <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                     <Zap className="w-5 h-5 text-yellow-300 fill-current" />
                  </div>
                  <div>
                     <h4 className="text-xs font-bold leading-none mb-1">Quiz: Neuroplastyczność</h4>
                     <p className="text-[9px] text-indigo-200 font-medium">Sprawdź swoją wiedzę (5 pytań)</p>
                  </div>
               </div>
               <ArrowRight className="w-4 h-4 opacity-70 group-hover/quiz:opacity-100 group-hover/quiz:translate-x-1 transition-all" />
            </div>

            {/* Bottom: Dense List 2x2 or Stack */}
            <div className="flex-1 bg-white rounded-3xl p-2 border border-slate-100 grid grid-rows-2 gap-2 overflow-hidden">
               {gridList.slice(0, 2).map((article, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer group/list flex items-center gap-3">
                     <div className="w-10 h-10 rounded-xl bg-white shrink-0 overflow-hidden shadow-sm">
                        <img src={`https://source.unsplash.com/random/100x100?brain,${idx}`} className="w-full h-full object-cover group-hover/list:scale-110 transition-transform" />
                     </div>
                     <div className="min-w-0">
                        <h5 className="text-[10px] font-bold text-slate-800 leading-snug truncate group-hover/list:text-indigo-600 transition-colors">
                           {article.title}
                        </h5>
                        <div className="flex items-center gap-2 mt-1">
                           <span className="text-[8px] px-2 py-0.5 bg-white rounded-full text-slate-500 font-bold shadow-sm">{idx === 0 ? "SM" : "Alzheimer"}</span>
                           <span className="text-[9px] text-slate-400 font-medium">2h temu</span>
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
    <div className="flex flex-col gap-6 h-full">
       <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-2 group transition-colors hover:text-[--color-brand-primary]">
          Zobacz wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <div className="flex-1 flex flex-col gap-6">
         
         {/* Top Section: Hero Split */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left: Main Hero Card */}
            <div className="relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-xl transition-all min-h-[340px] md:min-h-[400px]">
               <img src={heroImage} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
               <div className="absolute inset-0 bg-gradient-to-t from-red-950/90 via-red-900/30 to-transparent mix-blend-multiply"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
               
               <div className="absolute top-5 left-5">
                   <div className="flex items-center gap-2">
                       <span className="bg-red-600 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                         <Activity className="w-3 h-3" /> Raport
                       </span>
                       <span className="bg-black/30 backdrop-blur-md text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/20">
                         3 min czytania
                       </span>
                   </div>
               </div>

               <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-2xl font-black text-white leading-tight mb-3 drop-shadow-md tracking-tight">
                    {mainArticle.title}
                  </h3>
                  <p className="text-red-100 text-sm font-medium line-clamp-2 mb-5 opacity-90">
                    {mainArticle.excerpt}
                  </p>
                  
                  {/* Author / Interactive Element */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border border-white/10">
                              <HeartPulse className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-[10px] font-bold text-white uppercase tracking-wider">Kardio-Panel</span>
                      </div>
                      <button className="bg-white text-red-900 rounded-full w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                          <ArrowRight className="w-5 h-5" />
                      </button>
                  </div>
               </div>
            </div>

            {/* Right: Dense Side Stack */}
            <div className="flex flex-col gap-4">
               
               {/* Video Module (Compact) */}
               <div className="bg-slate-900 rounded-3xl p-4 flex items-center gap-4 relative overflow-hidden group/video cursor-pointer h-24 shadow-md">
                   <div className="absolute inset-0 opacity-30">
                       <img src="https://source.unsplash.com/random/200x100?surgery" className="w-full h-full object-cover grayscale mix-blend-overlay" />
                   </div>
                   <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shrink-0 relative z-10 group-hover/video:scale-110 transition-transform shadow-lg shadow-red-900/30">
                       <Play className="w-5 h-5 text-white fill-current ml-0.5" />
                   </div>
                   <div className="relative z-10">
                       <span className="text-[9px] font-black uppercase tracking-widest text-red-400 block mb-1">Wideo Chirurgia</span>
                       <h4 className="text-xs font-bold text-white leading-tight line-clamp-2">Nowa metoda ablacji hybrydowej (4 min)</h4>
                   </div>
               </div>

               {/* List of 3 Articles */}
               <div className="flex-1 bg-white rounded-3xl border border-slate-100 overflow-hidden flex flex-col shadow-sm">
                   {sideArticles.map((article, idx) => (
                       <div key={idx} className="flex-1 p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer group/item flex items-center gap-4">
                           <div className="w-16 h-12 rounded-xl bg-slate-100 shrink-0 overflow-hidden shadow-sm">
                               <img src={`https://source.unsplash.com/random/100x100?heart,${idx}`} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform" />
                           </div>
                           <div className="min-w-0">
                               <h5 className="text-[11px] font-bold text-slate-800 leading-snug line-clamp-2 group-hover/item:text-red-700 transition-colors mb-1">
                                   {article.title}
                               </h5>
                               <span className="text-[9px] text-slate-400 font-medium flex items-center gap-1 uppercase tracking-wide">
                                   <Clock className="w-3 h-3" /> {idx === 0 ? "2h" : idx === 1 ? "4h" : "1d"}
                               </span>
                           </div>
                       </div>
                   ))}
               </div>

            </div>
         </div>

         {/* Bottom Section: 3-Col Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {bottomArticles.map((article, idx) => (
                 <div key={idx} className="bg-white p-4 rounded-3xl border border-slate-100 hover:shadow-lg hover:border-red-100 transition-all group/mini">
                     <div className="flex items-center gap-2 mb-3">
                         <span className={`w-2 h-2 rounded-full ${idx === 0 ? 'bg-red-500' : 'bg-slate-200'}`}></span>
                         <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                             {idx === 0 ? "Wytyczne" : idx === 1 ? "Farmakologia" : "Konferencja"}
                         </span>
                     </div>
                     <h4 className="text-[11px] font-bold text-slate-900 leading-snug line-clamp-2 group-hover/mini:text-red-700 transition-colors">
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
    <div className="flex flex-col gap-6 h-full">
       <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 flex items-center gap-3">
           <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color }}></span>
           Info Med {specialization.name}
        </h2>
        <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-2 group transition-colors hover:text-[--color-brand-primary]">
          Zobacz wszystkie <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <div className="flex-1 flex flex-col gap-5">
         
         {/* Top Row: Hero (2/3) + Stat Card (1/3) */}
         <div className="flex flex-col md:flex-row gap-5">
             {/* Main Hero - Horizontal */}
             <div className="md:w-2/3 bg-orange-50 rounded-[2rem] p-5 flex flex-col justify-between border border-orange-100 group cursor-pointer hover:bg-orange-100/50 transition-colors relative overflow-hidden shadow-sm hover:shadow-md">
                 <div className="absolute top-0 right-0 w-40 h-40 bg-orange-200/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
                 
                 <div className="flex items-start justify-between mb-4 relative z-10">
                     <span className="inline-block px-3 py-1 bg-white/80 backdrop-blur text-orange-600 text-[9px] font-black uppercase tracking-widest rounded-full shadow-sm">
                        Technologie
                     </span>
                     <ArrowRight className="w-4 h-4 text-orange-400 group-hover:text-orange-600 transition-colors" />
                 </div>
                 
                 <div className="flex gap-5 items-center relative z-10">
                     <div className="w-24 h-24 rounded-2xl bg-white shadow-md shrink-0 overflow-hidden p-1.5 rotate-2 group-hover:rotate-0 transition-transform duration-500">
                        <img src={heroImage} className="w-full h-full object-cover rounded-xl" />
                     </div>
                     <div>
                        <h3 className="text-lg font-black text-slate-900 leading-tight mb-2 group-hover:text-orange-700 transition-colors">
                          {mainFeature.title}
                        </h3>
                        <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-2">
                          {mainFeature.excerpt}
                        </p>
                     </div>
                 </div>
             </div>

             {/* Stat/Data Module */}
             <div className="md:w-1/3 bg-slate-900 rounded-[2rem] p-5 flex flex-col justify-between text-white relative overflow-hidden group/stat shadow-xl">
                 <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-transparent"></div>
                 <div>
                    <div className="flex items-center gap-1.5 text-orange-400 mb-2">
                       <TrendingUp className="w-3 h-3" />
                       <span className="text-[9px] font-black uppercase tracking-widest">Refundacja</span>
                    </div>
                    <div className="text-4xl font-black mb-1">75%</div>
                    <p className="text-[10px] text-slate-400 leading-tight">Zniżki na pompy insulinowe nowej generacji od 1 marca.</p>
                 </div>
                 <div className="h-1.5 w-full bg-slate-800 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-orange-500 w-3/4 rounded-full"></div>
                 </div>
             </div>
         </div>

         {/* Middle Section: Dense Grid of 4 */}
         <div className="grid grid-cols-2 gap-4">
             {listItems.map((article, idx) => (
                 <div key={idx} className="bg-white p-4 rounded-3xl border border-slate-100 hover:shadow-md hover:border-orange-100 transition-all group/grid h-28 flex flex-col justify-between">
                     <div className="flex justify-between items-start">
                         <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">
                            {idx % 2 === 0 ? "Badania" : "Dieta"}
                         </span>
                         {idx === 0 && <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>}
                     </div>
                     <h4 className="text-[11px] font-bold text-slate-900 leading-snug line-clamp-2 group-hover/grid:text-orange-600 transition-colors">
                        {article.title}
                     </h4>
                 </div>
             ))}
         </div>

         {/* Bottom Footer Strip */}
         <div className="bg-white border border-slate-200 rounded-2xl p-3 flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
             <div className="flex items-center gap-3 overflow-hidden">
                 <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                    <ClipboardList className="w-5 h-5" />
                 </div>
                 <div className="min-w-0">
                    <h4 className="text-[11px] font-bold text-slate-900 truncate">Nowe wytyczne PTD 2026</h4>
                    <p className="text-[9px] text-slate-500 truncate">Aktualizacja standardów leczenia stopy cukrzycowej</p>
                 </div>
             </div>
             <button className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-orange-600 transition-colors whitespace-nowrap pr-2">
                Pobierz PDF
             </button>
         </div>

      </div>
    </div>
  );
}