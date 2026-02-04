import { cn } from "@/lib/utils";
import { Article } from "@/lib/data";
import { Play, Clock, ChevronRight, ArrowUpRight } from "lucide-react";

interface NewsCardProps {
  article: Article;
  variant?: "hero" | "standard" | "compact" | "opinion" | "list";
  className?: string;
}

export function NewsCard({ article, variant = "standard", className }: NewsCardProps) {
  const categoryColor = `var(${article.category.colorVar})`;
  const categoryBg = `var(${article.category.lightColorVar})`;

  if (variant === "hero") {
    return (
      <div 
        className={cn("group relative grid grid-cols-1 overflow-hidden bg-white rounded-xl shadow-lg shadow-slate-200/50 transition-all duration-500 hover:shadow-xl hover:shadow-slate-300/60 h-full border border-slate-100", className)}
        data-testid={`card-hero-${article.id}`}
      >
        <div className="relative aspect-video w-full overflow-hidden">
           {article.type === "video" && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors backdrop-blur-[2px]">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/50 text-white shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:bg-[--color-brand-primary] group-hover:border-transparent">
                <Play className="ml-1 h-8 w-8 fill-current" />
              </div>
            </div>
          )}
          <img 
            src={article.image} 
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute top-4 left-4">
             <span 
              className="inline-flex px-3 py-1.5 text-[10px] font-black text-white uppercase tracking-widest rounded-full backdrop-blur-md shadow-sm"
              style={{ backgroundColor: categoryColor }}
            >
              {article.category.name}
            </span>
          </div>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
          
          <div className="absolute bottom-0 left-0 p-8 w-full">
             <div className="flex items-center space-x-3 mb-4">
               {article.isBreaking && (
                  <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 uppercase tracking-wide animate-pulse rounded-sm">
                    Na żywo
                  </span>
               )}
               <span className="text-xs text-white/80 flex items-center font-medium backdrop-blur-sm bg-black/30 px-2 py-0.5 rounded-full">
                 <Clock className="w-3 h-3 mr-1.5" /> {article.date}
               </span>
             </div>
             
             <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-white mb-4 font-sans drop-shadow-sm group-hover:text-red-50 transition-colors">
               {article.title}
             </h2>
             
             <p className="text-white/90 font-serif text-lg leading-relaxed line-clamp-2 max-w-3xl drop-shadow-sm">
               {article.excerpt}
             </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "standard") {
    return (
      <div className={cn("group flex flex-col bg-white rounded-xl overflow-hidden shadow-sm shadow-slate-200/50 border border-slate-100 transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/80 hover:-translate-y-1", className)}>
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
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute top-3 left-3">
              <span 
                className="inline-block px-2 py-1 text-[9px] font-bold uppercase tracking-widest rounded bg-white/90 backdrop-blur-sm shadow-sm"
                style={{ color: categoryColor }}
              >
                {article.category.name}
              </span>
            </div>
          </div>
        )}
        
        <div className="flex flex-col p-5">
          <div className="flex items-center justify-between mb-3">
             <span className="text-[10px] font-bold text-[--color-text-tertiary] uppercase tracking-wide flex items-center">
               <span className="w-1.5 h-1.5 rounded-full bg-gray-300 mr-2 group-hover:bg-[--color-brand-primary] transition-colors"></span>
               {article.type === "video" ? "Wideo" : "Artykuł"}
             </span>
             <span className="text-[10px] text-[--color-text-muted]">{article.date}</span>
          </div>
          
          <h3 className="text-lg font-bold leading-snug text-[--color-text-primary] mb-3 group-hover:text-[--color-brand-primary] transition-colors font-sans">
            {article.title}
          </h3>
          
          <p className="text-[--color-text-secondary] font-serif text-sm leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
          
          <div className="mt-4 pt-4 border-t border-slate-50 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
             <span className="text-xs font-bold text-[--color-brand-primary] flex items-center uppercase tracking-wide">
               Czytaj więcej <ArrowUpRight className="w-3 h-3 ml-1" />
             </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "opinion") {
    return (
      <div className={cn("group relative flex gap-5 bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:bg-slate-50/50", className)}>
        <div className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full transition-all" style={{ backgroundColor: categoryColor }}></div>
        
        {article.author && (
          <div className="shrink-0 relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-gray-200 to-transparent transform rotate-45 -z-10 group-hover:scale-110 transition-transform"></div>
            <img 
              src={article.author.avatar} 
              alt={article.author.name}
              className="h-14 w-14 rounded-full object-cover ring-2 ring-white shadow-md grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </div>
        )}
        <div className="flex flex-col">
           <div className="flex items-center gap-2 mb-1.5">
             <span className="text-xs font-bold text-[--color-text-primary]">{article.author?.name}</span>
             <span className="text-[10px] text-[--color-text-tertiary] uppercase tracking-wide border px-1 rounded">{article.author?.title}</span>
           </div>
           <h4 className="text-lg font-serif italic leading-tight text-[--color-text-primary] group-hover:text-[--color-brand-primary] transition-colors mb-2">
             "{article.title}"
           </h4>
           <div className="text-xs font-bold uppercase tracking-wider flex items-center text-[--color-brand-primary] opacity-60 group-hover:opacity-100 transition-opacity">
             Czytaj opinię <ChevronRight className="w-3 h-3 ml-1" />
           </div>
        </div>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className={cn("group flex items-start gap-4 py-4 border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors px-2 rounded-lg -mx-2", className)}>
         <div className="mt-1.5 h-2 w-2 rounded-full shrink-0 shadow-sm group-hover:scale-125 transition-transform" style={{ backgroundColor: categoryColor }} />
         <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-[--color-text-muted] mb-1 group-hover:text-[--color-text-primary] transition-colors">
              {article.category.name}
            </span>
            <h4 className="text-sm font-semibold text-[--color-text-primary] leading-snug group-hover:text-[--color-brand-primary] transition-colors font-sans">
              {article.title}
            </h4>
         </div>
      </div>
    );
  }

  return null;
}
