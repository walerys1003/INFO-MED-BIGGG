import { ArrowRight, Play, FileText, TrendingUp, Calendar, MessageSquare, ChevronRight, Clock } from "lucide-react";
import { Specialization, Article } from "@/lib/data";

interface BentoProps {
  specialization: Specialization;
  articles: Article[];
  heroImage: string;
}

// VARIANT 1: "EDITORIAL CLASSIC" - Clean, white, newspaper style
// Replaces GraphicHero for a more sophisticated, light look
export function EditorialClassicBento({ specialization, articles, heroImage }: BentoProps) {
  const mainArticle = articles[0];
  const listArticles = articles.slice(1, 4);

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-100 last:border-r-0 pr-4 group">
      {/* Header - Minimalist */}
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
         <span className="w-2 h-2 rounded-full bg-rose-600"></span>
         <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">{specialization.name}</h3>
      </div>

      {/* Main Story */}
      <div className="mb-4 group-hover:opacity-90 transition-opacity cursor-pointer">
         <div className="aspect-[3/2] w-full overflow-hidden mb-3 relative">
            <img src={heroImage} className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 bg-rose-600 text-white text-[8px] font-bold px-1.5 py-0.5 uppercase tracking-widest">
               Raport
            </div>
         </div>
         <h4 className="text-sm font-bold text-slate-900 leading-tight mb-2 group-hover:text-rose-700 transition-colors font-serif">
            {mainArticle.title}
         </h4>
         <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">
            {mainArticle.excerpt}
         </p>
      </div>

      {/* Clean List */}
      <div className="mt-auto space-y-3 pt-3 border-t border-slate-100">
         {listArticles.map((article, idx) => (
            <div key={idx} className="flex items-start gap-2 group/item cursor-pointer">
               <span className="text-[10px] text-rose-500 font-bold mt-0.5">›</span>
               <h5 className="text-[10px] font-medium text-slate-700 leading-snug group-hover/item:text-slate-900 group-hover/item:underline decoration-slate-300 underline-offset-2">
                  {article.title}
               </h5>
            </div>
         ))}
      </div>
    </div>
  );
}

// VARIANT 2: "NEWS WIRE" - Dense text list with timestamps
// Replaces DataStack for a cleaner, wire-service feel
export function NewsWireBento({ specialization, articles }: BentoProps) {
  const list = articles.slice(0, 5);

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-100 last:border-r-0 pr-4 group">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
         <span className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-rose-600 transition-colors"></span>
         <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">{specialization.name}</h3>
         <span className="ml-auto text-[8px] font-bold text-slate-400 uppercase">24h</span>
      </div>

      <div className="flex flex-col gap-0">
         {list.map((article, idx) => (
            <div key={idx} className="py-2.5 border-b border-slate-50 last:border-0 group/item cursor-pointer hover:bg-slate-50/50 -mx-2 px-2 rounded-md transition-colors">
               <div className="flex items-center gap-2 mb-1">
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                     <Clock className="w-2.5 h-2.5" />
                     {idx === 0 ? "14:30" : idx === 1 ? "12:15" : "Wczoraj"}
                  </span>
                  {idx === 0 && <span className="text-[7px] font-black text-rose-600 bg-rose-50 px-1 rounded uppercase">Pilne</span>}
               </div>
               <h4 className="text-[11px] font-bold text-slate-900 leading-snug group-hover/item:text-rose-700 transition-colors">
                  {article.title}
               </h4>
            </div>
         ))}
      </div>

      <button className="mt-auto pt-3 text-left text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-rose-600 transition-colors flex items-center gap-1 group/btn">
         Więcej informacji <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}

// VARIANT 3: "MEDIA LIGHT" - Video/Image focus, light theme
// Replaces VisualTypo (the dark one) with a white/light version
export function MediaLightBento({ specialization, articles, heroImage }: BentoProps) {
  const mainArticle = articles[0];
  const subList = articles.slice(1, 3);

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-100 last:border-r-0 pr-4 group">
       <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
         <span className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-rose-600 transition-colors"></span>
         <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">{specialization.name}</h3>
      </div>
       
       <div className="relative aspect-video w-full overflow-hidden mb-4 group/img cursor-pointer">
          <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105" />
          <div className="absolute inset-0 bg-black/10 group-hover/img:bg-transparent transition-colors"></div>
          <div className="absolute bottom-2 right-2 w-8 h-8 bg-white/90 backdrop-blur rounded flex items-center justify-center shadow-sm group-hover/img:scale-110 transition-transform">
             <Play className="w-4 h-4 text-rose-600 fill-current ml-0.5" />
          </div>
       </div>

       <div className="mb-4">
          <h4 className="text-sm font-bold text-slate-900 leading-tight mb-2 group-hover:text-rose-700 transition-colors">
             {mainArticle.title}
          </h4>
       </div>

       <div className="mt-auto space-y-2 pt-2 border-t border-slate-100">
          {subList.map((article, idx) => (
             <div key={idx} className="flex items-center gap-3 group/row cursor-pointer py-1">
                <div className="w-10 h-8 bg-slate-100 rounded overflow-hidden shrink-0 grayscale group-hover/row:grayscale-0 transition-all">
                   <img src={`https://source.unsplash.com/random/100x100?medical,${idx}`} className="w-full h-full object-cover" />
                </div>
                <p className="text-[10px] font-medium text-slate-600 leading-tight line-clamp-2 group-hover/row:text-slate-900">
                   {article.title}
                </p>
             </div>
          ))}
       </div>
    </div>
  );
}

// VARIANT 4: "OPINION COLUMN" - Clean typography focus
// Replaces SplitDose for a more editorial look
export function OpinionColumnBento({ specialization, articles }: BentoProps) {
  const mainArticle = articles[0];
  const list = articles.slice(1, 4);

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-100 last:border-r-0 pr-4 group">
       <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
         <span className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-rose-600 transition-colors"></span>
         <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">{specialization.name}</h3>
      </div>

       <div className="bg-slate-50 p-4 rounded-none border-l-2 border-rose-500 mb-4 cursor-pointer hover:bg-slate-100 transition-colors">
          <span className="text-[8px] font-black uppercase tracking-widest text-rose-600 mb-1 block">Analiza Eksperta</span>
          <h4 className="text-xs font-bold text-slate-900 leading-snug mb-2 font-serif">
             "{mainArticle.title}"
          </h4>
          <div className="flex items-center gap-2 mt-2">
             <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden">
                <img src="https://source.unsplash.com/random/100x100?doctor" className="w-full h-full object-cover" />
             </div>
             <span className="text-[9px] font-medium text-slate-500">Dr hab. Medyk</span>
          </div>
       </div>

       <div className="flex flex-col gap-2 mt-auto">
          {list.map((article, idx) => (
             <div key={idx} className="group/item cursor-pointer border-b border-slate-50 pb-2 last:border-0 last:pb-0">
                <h5 className="text-[10px] font-bold text-slate-800 leading-snug group-hover/item:text-rose-700 transition-colors mb-0.5">
                   {article.title}
                </h5>
                <span className="text-[8px] text-slate-400">Komentarz • {idx === 0 ? "2h temu" : "1d temu"}</span>
             </div>
          ))}
       </div>
    </div>
  );
}