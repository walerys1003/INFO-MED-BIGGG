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
    return (
      <div 
        className={cn("group relative grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-200/40 transition-all duration-500 hover:shadow-2xl hover:shadow-slate-300/50 h-full border border-white/50", className)}
        data-testid={`card-hero-${article.id}`}
      >
        <div className="relative h-full w-full overflow-hidden">
           {article.type === "video" && (
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/40 text-white shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:bg-[--color-brand-primary] group-hover:border-[--color-brand-primary]">
                <Play className="ml-1 h-8 w-8 fill-current" />
              </div>
            </div>
          )}
          <img 
            src={article.image} 
            alt={article.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />
          
          {/* Advanced Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent z-10" />
          
          <div className="absolute top-5 left-5 z-20">
             <span 
              className="inline-flex items-center px-3 py-1 text-[10px] font-black text-white uppercase tracking-widest rounded-full backdrop-blur-md border border-white/20 shadow-sm"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.2)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full mr-2" style={{ backgroundColor: categoryColor }}></span>
              {article.category.name}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 p-8 w-full z-20">
             <div className="flex items-center space-x-3 mb-4">
               {article.isBreaking && (
                  <span className="flex items-center gap-1.5 bg-red-600/90 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-1 uppercase tracking-wide rounded-full shadow-lg shadow-red-900/40 animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                    Na żywo
                  </span>
               )}
               <span className="text-xs text-slate-200 flex items-center font-medium px-2 py-0.5 rounded-full border border-white/10 bg-black/20 backdrop-blur-sm">
                 <Clock className="w-3.5 h-3.5 mr-1.5" /> {article.date}
               </span>
             </div>
             
             <h2 className="text-3xl md:text-5xl font-extrabold leading-[1.05] text-white mb-5 font-sans tracking-tight drop-shadow-md group-hover:text-red-50 transition-colors">
               {article.title}
             </h2>
             
             <p className="text-slate-200/90 font-serif text-lg md:text-xl leading-relaxed line-clamp-2 max-w-4xl drop-shadow-sm border-l-2 border-white/30 pl-4">
               {article.excerpt}
             </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "standard") {
    return (
      <div className={cn("group flex flex-col bg-white rounded-xl overflow-hidden shadow-sm shadow-slate-200/50 border border-slate-100/80 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-1 h-full", className)}>
        {article.image && (
          <div className="relative aspect-[16/10] w-full overflow-hidden">
             {article.type === "video" && (
                <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/30 backdrop-blur-sm text-white shadow-lg group-hover:scale-110 transition-transform border border-white/50">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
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
                className="inline-block px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest rounded-full bg-white/95 backdrop-blur-sm shadow-sm border border-slate-100"
                style={{ color: categoryColor }}
              >
                {article.category.name}
              </span>
            </div>
            
            {/* Share overlay on hover */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
               <button className="p-2 bg-white/90 backdrop-blur text-slate-700 rounded-full hover:bg-white hover:text-[--color-brand-primary] shadow-sm transition-colors">
                 <Share2 className="w-3.5 h-3.5" />
               </button>
            </div>
          </div>
        )}
        
        <div className="flex flex-col p-6 flex-1 relative">
          {/* Subtle gradient highlight on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-50/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
               <span className="text-[10px] font-bold text-[--color-text-tertiary] uppercase tracking-wide flex items-center bg-slate-100/50 px-2 py-0.5 rounded-full">
                 <span className="w-1.5 h-1.5 rounded-full mr-2 transition-colors duration-300" style={{ backgroundColor: categoryColor }}></span>
                 {article.type === "video" ? "Wideo" : "Artykuł"}
               </span>
               <span className="text-[10px] font-medium text-[--color-text-muted]">{article.date}</span>
            </div>
            
            <h3 className="text-xl font-bold leading-tight text-[--color-text-primary] mb-3 group-hover:text-[--color-brand-primary] transition-colors font-sans tracking-tight">
              {article.title}
            </h3>
            
            <p className="text-[--color-text-secondary] font-serif text-[15px] leading-relaxed line-clamp-3 mb-4">
              {article.excerpt}
            </p>
            
            <div className="flex items-center text-xs font-bold text-[--color-text-muted] group-hover:text-[--color-brand-primary] transition-colors mt-auto pt-2 border-t border-slate-50">
               <span className="uppercase tracking-wider">Czytaj</span>
               <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
            </div>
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
      <div className={cn("group flex items-start gap-4 py-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors px-3 rounded-xl -mx-3", className)}>
         <div className="mt-2 h-2 w-2 rounded-full shrink-0 shadow-sm group-hover:ring-2 ring-offset-2 ring-offset-white transition-all duration-300" style={{ backgroundColor: categoryColor, '--tw-ring-color': categoryColor } as React.CSSProperties} />
         <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-[--color-text-muted] mb-1 group-hover:text-[--color-text-primary] transition-colors flex items-center gap-1.5">
              {article.category.name}
            </span>
            <h4 className="text-[15px] font-semibold text-[--color-text-primary] leading-snug group-hover:text-[--color-brand-primary] transition-colors font-sans tracking-tight">
              {article.title}
            </h4>
         </div>
      </div>
    );
  }

  return null;
}
