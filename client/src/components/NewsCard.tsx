import { cn } from "@/lib/utils";
import { Article } from "@/lib/data";
import { Play, Clock, ChevronRight, ArrowUpRight, TrendingUp, Share2 } from "lucide-react";

interface NewsCardProps {
  article: Article;
  variant?: "hero" | "standard" | "compact" | "opinion" | "list";
  className?: string;
}

export function NewsCard({ article, variant = "standard", className }: NewsCardProps) {
  const categoryColor = `var(${article.category.colorVar})`;
  // Use color-mix for dynamic background opacity without needed separate vars
  const categoryBg = `color-mix(in srgb, var(${article.category.colorVar}), white 90%)`;

  if (variant === "hero") {
    // 2026 Split Hero Layout
    return (
      <div 
        className={cn("group relative flex flex-col md:flex-row overflow-hidden rounded-[2.5rem] bg-white shadow-xl shadow-slate-200/40 transition-all duration-500 hover:shadow-2xl hover:shadow-rose-900/5 h-full border border-slate-100", className)}
        data-testid={`card-hero-${article.id}`}
      >
        {/* Left Content Side */}
        <div className="md:w-5/12 relative flex flex-col justify-between p-8 lg:p-10 bg-white z-20 h-full min-h-[450px]">
           <div className="relative space-y-6">
             <div className="flex items-center gap-3">
               {article.isBreaking && (
                  <span className="flex items-center gap-1.5 bg-[--color-brand-light] text-white text-[10px] font-black px-3 py-1.5 uppercase tracking-widest rounded-full shadow-lg shadow-rose-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                    Na żywo
                  </span>
               )}
               <span 
                  className="inline-flex items-center px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-full border bg-white shadow-sm"
                  style={{ 
                    color: categoryColor,
                    borderColor: `color-mix(in srgb, ${categoryColor}, white 80%)`
                  }}
                >
                  {article.category.name}
                </span>
             </div>

             <h2 className="text-3xl lg:text-[2.75rem] font-black leading-[1.05] text-slate-900 tracking-tight group-hover:text-[--color-brand-primary] transition-colors duration-300">
               {article.title}
             </h2>
             
             <p className="text-slate-500 text-base leading-relaxed line-clamp-4 border-l-[3px] border-slate-100 pl-4 max-w-md">
               {article.excerpt}
             </p>
           </div>

           <div className="mt-8 pt-6 border-t border-slate-50 grid grid-cols-2 gap-6">
              <div>
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Lokalizacja</span>
                 <span className="text-xs font-bold text-slate-900 block">Centrum Kliniczne UM</span>
              </div>
              <div>
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Ekspert</span>
                 <span className="text-xs font-bold text-slate-900 block">prof. dr hab. Jan Kowalski</span>
              </div>
           </div>

           <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wide">
                 <Clock className="w-4 h-4" />
                 <span>Dzisiaj, 14:00</span>
              </div>
              
              <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 group/btn hover:text-[--color-brand-primary] transition-colors">
                 Czytaj Dalej <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
              </button>
           </div>
        </div>

        {/* Right Media Side with Diagonal Cut */}
        <div className="md:w-7/12 relative h-64 md:h-full overflow-hidden">
           {/* Custom Diagonal Mask using Clip Path for a cleaner, sharper cut */}
           <div className="absolute inset-0 z-10 bg-white pointer-events-none" style={{ clipPath: 'polygon(0 0, 15% 0, 0 100%, 0 100%)' }}></div>
           
           {/* Alternative SVG divider for perfect anti-aliasing */}
           <svg className="absolute top-0 bottom-0 -left-1 w-24 h-full z-10 text-white hidden md:block" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M0 0 L100 0 L40 100 L0 100 Z" fill="currentColor" />
           </svg>

           {article.type === "video" && (
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:bg-[--color-brand-primary] group-hover:border-transparent">
                <Play className="ml-1 h-8 w-8 fill-current" />
              </div>
            </div>
          )}
          
          <img 
            src={article.image} 
            alt={article.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
          
          {/* Overlay Stats/Info */}
          <div className="absolute top-6 right-6 z-20 flex flex-col gap-2 items-end">
             <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl text-white text-center min-w-[80px]">
                <TrendingUp className="w-5 h-5 mx-auto mb-1" />
                <span className="text-[10px] font-bold block">Live Stats</span>
             </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "standard") {
    return (
      <div className={cn("group flex flex-col bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full", className)}>
        {article.image && (
          <div className="relative aspect-[4/3] w-full overflow-hidden p-4 pb-0">
             <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-inner">
               {article.type === "video" && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white shadow-xl ring-1 ring-white/40 group-hover:scale-110 transition-transform duration-500">
                      <Play className="ml-1 h-6 w-6 fill-current" />
                    </div>
                  </div>
                )}
              <img 
                src={article.image} 
                alt={article.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute top-3 left-3">
                <span 
                  className="inline-block px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest rounded bg-white shadow-sm"
                  style={{ color: categoryColor }}
                >
                  {article.category.name}
                </span>
              </div>
              {/* Share Icon top right */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/90 backdrop-blur p-1.5 rounded-full shadow-sm text-slate-400 hover:text-slate-900 cursor-pointer">
                  <Share2 className="w-3 h-3" />
                </div>
              </div>
             </div>
          </div>
        )}
        
        <div className="flex flex-col p-6 pt-4 flex-1 relative">
           <div className="flex items-center gap-2 mb-3 border-b border-slate-50 pb-3">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: categoryColor }}></span>
              <span className="text-[9px] font-black text-slate-900 uppercase tracking-wider">
                {article.type === "video" ? "Wideo" : "Artykuł"}
              </span>
              <span className="ml-auto text-[9px] font-bold text-slate-400 uppercase tracking-wider text-right">{article.date}</span>
           </div>
          
          <h3 className="text-xl font-black leading-tight text-slate-900 mb-3 group-hover:text-[--color-brand-primary] transition-colors font-sans tracking-tight">
            {article.title}
          </h3>
          
          <p className="text-slate-500 font-serif text-sm leading-relaxed line-clamp-3 mb-4 opacity-90">
            {article.excerpt}
          </p>
          
          <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-slate-900 mt-auto group/link">
             CZYTAJ <ArrowUpRight className="w-3 h-3 ml-1 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className={cn("group flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 h-full border border-slate-100", className)}>
         {/* Optional Image */}
         {article.image && (
            <div className="relative aspect-[16/9] w-full overflow-hidden">
               <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               {article.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                        <Play className="w-4 h-4 text-white fill-current" />
                     </div>
                  </div>
               )}
            </div>
         )}

         <div className="flex flex-col p-4 relative h-full">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: categoryColor }}></span>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">{article.category.name}</span>
            </div>
            
            <h3 className="text-sm font-bold leading-snug text-slate-900 mb-2 group-hover:text-[--color-brand-primary] transition-colors font-sans line-clamp-2">
              {article.title}
            </h3>

            {/* Added Excerpt */}
            <p className="text-xs text-slate-500 line-clamp-3 mb-3 leading-relaxed opacity-90">
               {article.excerpt}
            </p>
            
            <div className="mt-auto pt-2 flex items-center justify-between border-t border-slate-50">
               <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{article.date}</span>
               <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[--color-brand-primary] transition-colors" />
            </div>
         </div>
      </div>
    );
  }

  if (variant === "opinion") {
    return (
      <div className={cn("group relative flex gap-5 bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden", className)}>
        {/* Decorative background accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-transparent to-slate-50 opacity-50 rounded-bl-full pointer-events-none" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-100 group-hover:w-1.5 transition-all" style={{ backgroundColor: categoryColor }}></div>
        
        {article.author && (
          <div className="shrink-0 relative z-10">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-slate-200 to-transparent transform rotate-45 -z-10 group-hover:rotate-180 transition-transform duration-700"></div>
            <img 
              src={article.author.avatar} 
              alt={article.author.name}
              className="h-16 w-16 rounded-full object-cover ring-4 ring-white shadow-md grayscale group-hover:grayscale-0 transition-all duration-500"
            />
             <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-sm text-[--color-brand-primary]">
                <TrendingUp className="w-3 h-3" />
             </div>
          </div>
        )}
        <div className="flex flex-col z-10">
           <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-2">
             <span className="text-sm font-bold text-[--color-text-primary]">{article.author?.name}</span>
             <span className="text-[10px] text-[--color-text-tertiary] uppercase tracking-wide border border-slate-200 px-1.5 py-0.5 rounded-full bg-slate-50">{article.author?.title}</span>
           </div>
           <h4 className="text-lg font-serif italic leading-tight text-[--color-text-secondary] group-hover:text-[--color-text-primary] transition-colors mb-3">
             "{article.title}"
           </h4>
           <div className="text-xs font-bold uppercase tracking-wider flex items-center text-[--color-brand-primary] opacity-80 group-hover:opacity-100 transition-opacity">
             Pełna analiza <ChevronRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
           </div>
        </div>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className={cn("group flex items-center gap-4 py-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-3 rounded-xl -mx-3", className)}>
         {/* Optional Mini Image */}
         {article.image ? (
            <div className="shrink-0 relative w-16 h-16 rounded-lg overflow-hidden shadow-sm group-hover:shadow-md transition-all">
               <img src={article.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
               <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
            </div>
         ) : (
            <div className="mt-2 h-2 w-2 rounded-full shrink-0 shadow-sm group-hover:ring-2 ring-offset-2 ring-offset-white transition-all duration-300" style={{ backgroundColor: categoryColor, '--tw-ring-color': categoryColor } as React.CSSProperties} />
         )}
         
         <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-[--color-text-muted] mb-1 group-hover:text-[--color-text-primary] transition-colors flex items-center gap-1.5">
              {!article.image && article.category.name}
              {article.image && (
                <span className="flex items-center gap-1.5">
                   <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: categoryColor }}></span>
                   {article.category.name}
                </span>
              )}
            </span>
            <h4 className="text-[15px] font-semibold text-[--color-text-primary] leading-snug group-hover:text-[--color-brand-primary] transition-colors font-sans tracking-tight line-clamp-2">
              {article.title}
            </h4>
         </div>
      </div>
    );
  }

  return null;
}