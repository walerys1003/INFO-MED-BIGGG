      <main className="flex-1 w-full max-w-[1600px] mx-auto px-2 md:px-4 pt-36 pb-12">
        
        {/* HERO SECTION - Tighter layout */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mb-8 lg:mb-12">
          {/* Main Story (Left - 7 cols - Reduced from 8) */}
          <div className="lg:col-span-7 h-full min-h-[450px]">
            <NewsCard article={breakingNews} variant="hero" className="h-full shadow-lg" />
          </div>
          
          {/* Side Stories (Right - 5 cols - Increased for modules) */}
          <div className="lg:col-span-5 flex flex-col gap-4 lg:gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
               {secondaryNews.map(article => (
                 <NewsCard key={article.id} article={article} variant="standard" className="h-full" />
               ))}
            </div>
            
            {/* New Info-Graphic Modules Row */}
            <div className="grid grid-cols-2 gap-4">
               {/* Market Module */}
               <div className="bg-slate-900 text-white p-5 rounded-2xl flex flex-col justify-between shadow-lg relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500 blur-[50px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Giełda Medyczna</span>
                  <div>
                    <div className="text-2xl font-black text-white mb-1 flex items-center gap-2">
                      WIG-LEKI <span className="text-xs bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">+2.4%</span>
                    </div>
                    <span className="text-xs text-slate-400">Ostatnia sesja</span>
                  </div>
               </div>

               {/* Upcoming Event Module */}
               <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-lg flex flex-col justify-between group hover:border-rose-100 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                     <span className="text-[10px] font-bold uppercase tracking-widest text-[--color-brand-primary]">Webinar</span>
                     <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 leading-tight mb-1 group-hover:text-rose-700 transition-colors">Nowe standardy w kardiologii</h4>
                    <span className="text-xs text-slate-500 font-medium">Jutro, 18:00</span>
                  </div>
               </div>
            </div>
          </div>
        </section>