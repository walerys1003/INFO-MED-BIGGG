import { cn } from "@/lib/utils";
import { Article } from "@/lib/data";
import { Play, Clock, ChevronRight } from "lucide-react";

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
        className={cn("group relative grid grid-cols-1 overflow-hidden bg-white shadow-sm transition-all hover:shadow-md h-full", className)}
        data-testid={`card-hero-${article.id}`}
      >
        <div className="relative aspect-video w-full overflow-hidden">
           {article.type === "video" && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[--color-brand-primary] text-white shadow-lg transform transition-transform group-hover:scale-110">
                <Play className="ml-1 h-8 w-8 fill-current" />
              </div>
            </div>
          )}
          <img 
            src={article.image} 
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute bottom-0 left-0 p-4">
             <span 
              className="inline-block px-2 py-1 text-xs font-bold text-white uppercase tracking-wider mb-2"
              style={{ backgroundColor: categoryColor }}
            >
              {article.category.name}
            </span>
          </div>
        </div>
        
        <div className="flex flex-col p-6">
          <div className="flex items-center space-x-2 mb-3">
             {article.isBreaking && (
                <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wide animate-pulse">
                  Na żywo
                </span>
             )}
             <span className="text-xs text-[--color-text-tertiary] flex items-center">
               <Clock className="w-3 h-3 mr-1" /> {article.date}
             </span>
          </div>
          
          <h2 className="text-2xl font-bold leading-tight text-[--color-text-primary] mb-3 group-hover:text-[--color-brand-primary] transition-colors font-sans">
            {article.title}
          </h2>
          
          <p className="text-[--color-text-secondary] font-serif text-lg leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>
      </div>
    );
  }

  if (variant === "standard") {
    return (
      <div className={cn("group flex flex-col bg-white border-b border-[--color-border-light] pb-6 last:border-0", className)}>
        {article.image && (
          <div className="relative aspect-[3/2] w-full overflow-hidden mb-4">
             {article.type === "video" && (
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[--color-brand-primary] text-white shadow-md group-hover:scale-110 transition-transform">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </div>
                </div>
              )}
            <img 
              src={article.image} 
              alt={article.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span 
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: categoryColor }}
            >
              {article.category.name}
            </span>
             <span className="text-[10px] text-[--color-text-tertiary] uppercase">
               {article.type === "video" ? "Wideo" : "Artykuł"}
             </span>
          </div>
          
          <h3 className="text-lg font-bold leading-snug text-[--color-text-primary] mb-2 group-hover:text-[--color-brand-primary] transition-colors font-sans">
            {article.title}
          </h3>
          
          <p className="text-[--color-text-secondary] font-serif text-sm leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>
      </div>
    );
  }

  if (variant === "opinion") {
    return (
      <div className={cn("group flex gap-4 bg-[--color-surface-off-white] p-4 border-l-4 hover:bg-white transition-colors", className)} style={{ borderLeftColor: categoryColor }}>
        {article.author && (
          <img 
            src={article.author.avatar} 
            alt={article.author.name}
            className="h-16 w-16 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all"
          />
        )}
        <div className="flex flex-col">
           <div className="flex items-center gap-2 mb-1">
             <span className="text-xs font-bold text-[--color-text-primary]">{article.author?.name}</span>
             <span className="text-[10px] text-[--color-text-tertiary] uppercase tracking-wide">{article.author?.title}</span>
           </div>
           <h4 className="text-md font-bold leading-tight text-[--color-text-primary] group-hover:text-[--color-brand-primary] transition-colors font-serif italic">
             "{article.title}"
           </h4>
           <div className="mt-2 text-xs font-bold uppercase tracking-wider flex items-center text-[--color-brand-primary]">
             Czytaj opinię <ChevronRight className="w-3 h-3 ml-1" />
           </div>
        </div>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className={cn("group flex items-start gap-3 py-3 border-b border-dashed border-[--color-border-light] last:border-0", className)}>
         <div className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: categoryColor }} />
         <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-[--color-text-tertiary] mb-0.5">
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
