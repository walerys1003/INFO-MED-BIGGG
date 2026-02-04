  if (variant === "hero") {
    return (
      <div 
        className={cn("group relative grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-200/50 transition-all duration-500 hover:shadow-3xl hover:shadow-rose-900/10 h-full border border-slate-100", className)}
        data-testid={`card-hero-${article.id}`}
      >
        {/* Content Side - 5 Cols */}
        <div className="md:col-span-5 relative flex flex-col justify-between p-6 lg:p-8 bg-white z-20 order-2 md:order-1 h-full min-h-[400px]">
           {/* Subtle texture for text area */}
           <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
           
           <div className="relative space-y-4">
             <div className="flex items-center flex-wrap gap-2">
               {article.isBreaking && (
                  <span className="flex items-center gap-1.5 bg-rose-600 text-white text-[9px] font-black px-2.5 py-1 uppercase tracking-wider rounded-full shadow-lg shadow-rose-500/30 animate-pulse">
                    <span className="w-1 h-1 rounded-full bg-white"></span>
                    Na żywo
                  </span>
               )}
               <span 
                  className="inline-flex items-center px-2.5 py-1 text-[9px] font-black uppercase tracking-widest rounded-full border shadow-sm transition-colors"
                  style={{ 
                    backgroundColor: `color-mix(in srgb, ${categoryColor}, white 95%)`, 
                    color: categoryColor,
                    borderColor: `color-mix(in srgb, ${categoryColor}, white 80%)`
                  }}
                >
                  {article.category.name}
                </span>
             </div>

             <h2 className="text-2xl lg:text-3xl font-black leading-[1.1] text-slate-900 font-sans tracking-tight group-hover:text-[--color-brand-primary] transition-colors duration-300">
               {article.title}
             </h2>
             
             <p className="text-slate-500 font-serif text-sm lg:text-base leading-relaxed line-clamp-3 border-l-2 border-slate-200 pl-3">
               {article.excerpt}
             </p>
           </div>

           {/* Info Modules Grid - Added requested modules */}
           <div className="relative mt-6 grid grid-cols-2 gap-3 pt-6 border-t border-slate-100">
              <div className="flex flex-col gap-1">
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Lokalizacja</span>
                 <span className="text-xs font-bold text-slate-700">Centrum Kliniczne UM</span>
              </div>
              <div className="flex flex-col gap-1">
                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Ekspert</span>
                 <span className="text-xs font-bold text-slate-700">prof. dr hab. Jan Kowalski</span>
              </div>
           </div>

           <div className="relative mt-6 flex items-center gap-4 pt-2">
              <span className="text-xs text-slate-400 flex items-center font-bold uppercase tracking-wide">
                 <Clock className="w-3.5 h-3.5 mr-1.5 text-slate-300" /> {article.date}
               </span>
               <div className="h-px flex-1 bg-slate-100"></div>
               <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[--color-brand-primary] group/btn hover:bg-rose-50 px-3 py-1.5 rounded-full transition-colors">
                 Czytaj dalej <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
               </button>
           </div>
        </div>

        {/* Media Side - 7 Cols */}
        <div className="md:col-span-7 relative h-64 md:h-full overflow-hidden order-1 md:order-2">
           {/* Angled Divider - Adjusted for proportion */}
           <div className="absolute top-0 bottom-0 -left-12 w-24 bg-white transform -skew-x-12 z-10 hidden md:block border-r border-slate-50 shadow-xl"></div>
           
           {article.type === "video" && (
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/40 text-white shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:bg-[--color-brand-primary] group-hover:border-[--color-brand-primary]">
                <Play className="ml-1 h-6 w-6 fill-current" />
              </div>
            </div>
          )}
          <img 
            src={article.image} 
            alt={article.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent pointer-events-none" />
        </div>
      </div>
    );
  }