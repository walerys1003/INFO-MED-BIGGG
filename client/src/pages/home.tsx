import { Header } from "@/components/Layout";
import { Footer } from "@/components/Footer";
import { NewsCard } from "@/components/NewsCard";
import { SectionHeader } from "@/components/SectionHeader";
import { articles, specializations } from "@/lib/data";

export default function Home() {
  // Helpers to get data
  const breakingNews = articles.find(a => a.id === "1") || articles[0];
  const secondaryNews = [articles[1], articles[2]];
  const opinionNews = articles.find(a => a.type === "opinion") || articles[4];
  const listNews = articles.slice(5, 8);
  
  // Specific sections
  const oncologyNews = articles.filter(a => a.category.slug === "onkologia").slice(0, 3);
  
  // Create a placeholder list for other sections since we don't have infinite mock data
  const placeholderNews = (category: any) => [
    {
      ...articles[5], 
      id: `${category.id}-1`, 
      title: `Nowe wytyczne w dziedzinie ${category.name.toLowerCase()}: Standardy 2026`,
      category: category
    },
    {
       ...articles[7],
       id: `${category.id}-2`,
       title: `Raport specjalny: Przyszłość leczenia w ${category.name.toLowerCase()}`,
       category: category
    }
  ];

  return (
    <div className="min-h-screen bg-[--color-surface-off-white] flex flex-col font-sans">
      <Header />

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

        {/* OPINION & LIST SECTION */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16 border-t border-[--color-border-light] pt-8">
           <div className="md:col-span-4">
             <div className="flex items-center gap-2 mb-4">
               <div className="w-1 h-6 bg-[--color-text-primary]"></div>
               <h3 className="text-xl font-bold uppercase tracking-wider">Opinie Ekspertów</h3>
             </div>
             <div className="flex flex-col gap-4">
               <NewsCard article={opinionNews} variant="opinion" />
               <NewsCard article={{...opinionNews, id: "op2", author: {name: "dr hab. Jerzy Nowak", title: "Kardiolog", avatar: "/images/doctor-2.png"}, title: "System ukazuje nam efekt myślenia danego"}} variant="opinion" />
               <NewsCard article={{...opinionNews, id: "op3", author: {name: "prof. Anna Wiśniewska", title: "Onkolog", avatar: "/images/doctor-1.png"}, title: "Przyszłość terapii celowanych w Polsce"}} variant="opinion" />
             </div>
           </div>
           
           <div className="md:col-span-5">
             <div className="flex items-center gap-2 mb-4">
               <div className="w-1 h-6 bg-[--color-brand-primary]"></div>
               <h3 className="text-xl font-bold uppercase tracking-wider">Najważniejsze dzisiaj</h3>
             </div>
             <div className="bg-white p-6 shadow-sm border border-[--color-border-light]">
                <NewsCard article={listNews[0]} variant="list" />
                <NewsCard article={listNews[1]} variant="list" />
                <NewsCard article={listNews[2]} variant="list" />
                <NewsCard article={{...listNews[0], id: "extra1", title: "Zmiany w refundacji leków kardiologicznych od 1 marca", image: "/images/news-pharma.jpg"}} variant="list" />
             </div>
           </div>
           
           <div className="md:col-span-3">
             <div className="bg-[--color-surface-light] p-6 h-full flex flex-col items-center justify-center text-center border border-[--color-border-default]">
                <span className="text-xs font-bold text-[--color-text-tertiary] uppercase mb-2">Reklama</span>
                <div className="w-full aspect-square bg-gray-200 flex items-center justify-center mb-4 text-[--color-text-muted] font-mono text-xs">
                  300x250
                </div>
                <p className="text-sm font-bold text-[--color-text-secondary]">
                  Miejsce na Twoją reklamę
                </p>
             </div>
           </div>
        </section>

        {/* MASONRY SPECIALIZATION SECTION - "Broken Grid" 2026 Style */}
        <div className="mb-16">
           <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 text-center flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-slate-300"></span>
              Przegląd Specjalizacji
              <span className="w-8 h-px bg-slate-300"></span>
           </h2>
           
           <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min">
              {/* Row 1: Featured Large (Oncology) + Stacked List (Neurology) */}
              <div className="md:col-span-8 flex flex-col">
                <SectionHeader title={specializations[0].name} colorVar={specializations[0].colorVar} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                   <NewsCard article={articles[1]} variant="standard" className="h-full" />
                   <div className="flex flex-col gap-4">
                      <NewsCard article={articles[3]} variant="list" className="bg-white shadow-sm p-4 rounded-2xl border border-slate-100" />
                      {placeholderNews(specializations[0]).map(a => (
                         <NewsCard key={a.id} article={a} variant="list" className="bg-white shadow-sm p-4 rounded-2xl border border-slate-100" />
                      ))}
                   </div>
                </div>
              </div>
              
              <div className="md:col-span-4 flex flex-col">
                 <SectionHeader title={specializations[3].name} colorVar={specializations[3].colorVar} />
                 <div className="flex flex-col gap-4 bg-slate-50 p-6 rounded-3xl h-full border border-slate-100">
                    {placeholderNews(specializations[3]).map(a => (
                      <NewsCard key={a.id} article={a} variant="list" className="bg-white p-3 rounded-xl shadow-sm border-0" />
                    ))}
                    <div className="mt-auto pt-4 border-t border-slate-200">
                      <NewsCard article={{...articles[0], title: "Nowe standardy w neurologii", category: specializations[3]}} variant="compact" />
                    </div>
                 </div>
              </div>
              
              {/* Row 2: 3-Col Equal (Cardio, Rheuma, Gastro) */}
              <div className="md:col-span-4 mt-8">
                 <SectionHeader title={specializations[1].name} colorVar={specializations[1].colorVar} />
                 <NewsCard article={articles[0]} variant="standard" />
              </div>
              <div className="md:col-span-4 mt-8">
                 <SectionHeader title={specializations[4].name} colorVar={specializations[4].colorVar} />
                 <div className="flex flex-col gap-3">
                    {placeholderNews(specializations[4]).map(a => (
                       <NewsCard key={a.id} article={a} variant="list" />
                    ))}
                 </div>
              </div>
              <div className="md:col-span-4 mt-8">
                 <SectionHeader title={specializations[6].name} colorVar={specializations[6].colorVar} />
                 <NewsCard article={{...articles[2], category: specializations[6]}} variant="standard" />
              </div>

              {/* Row 3: Full Width Split (Diabetology & Pulmonology) */}
              <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 bg-white rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/40 border border-slate-100">
                  <div className="md:pr-8 md:border-r border-slate-100">
                     <SectionHeader title={specializations[2].name} colorVar={specializations[2].colorVar} />
                     <div className="flex gap-6 items-start">
                        <div className="w-1/3 shrink-0">
                           <img src="/images/news-diabetes.jpg" className="w-full aspect-square object-cover rounded-2xl shadow-md rotate-[-2deg]" alt="Diabetes" />
                        </div>
                        <div className="flex-1">
                           <NewsCard article={articles[5]} variant="list" className="border-0 p-0 mb-4" />
                           <NewsCard article={{...listNews[1], category: specializations[2]}} variant="list" className="border-0 p-0" />
                        </div>
                     </div>
                  </div>
                  <div className="md:pl-8">
                     <SectionHeader title={specializations[5].name} colorVar={specializations[5].colorVar} />
                     <div className="grid grid-cols-2 gap-4">
                        <NewsCard article={{...articles[2], category: specializations[5]}} variant="compact" />
                        <NewsCard article={{...articles[7], category: specializations[5]}} variant="compact" />
                     </div>
                  </div>
              </div>
           </div>
        </div>
        
        {/* Full Width Banner - Modernized */}
         <div className="my-20 relative overflow-hidden rounded-[3rem] bg-slate-900 text-white p-12 lg:p-16 text-center shadow-2xl shadow-rose-900/20 isolate">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-600 via-rose-900 to-slate-900 opacity-90 -z-10"></div>
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-rose-500 rounded-full blur-[100px] opacity-40"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[120px] opacity-30"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-black uppercase tracking-[0.2em] mb-6">Społeczność</span>
              <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-[0.9]">
                DOŁĄCZ DO ELITY<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">20,000 LEKARZY</span>
              </h2>
              <p className="text-xl text-slate-300 mb-10 font-serif max-w-xl">
                Otrzymuj spersonalizowany przegląd prasy medycznej z Twojej specjalizacji codziennie rano prosto na maila.
              </p>
              
              <div className="w-full max-w-md bg-white/5 p-1.5 rounded-full border border-white/10 backdrop-blur-sm flex">
                 <input 
                   type="email" 
                   placeholder="Twój adres e-mail" 
                   className="flex-1 bg-transparent border-0 px-6 text-white placeholder:text-slate-400 focus:ring-0 focus:outline-none" 
                 />
                 <button className="px-8 py-3 rounded-full bg-white text-slate-900 font-black uppercase text-xs tracking-widest hover:bg-rose-50 transition-colors">
                   Dołącz
                 </button>
              </div>
            </div>
         </div>

        {/* Remaining Sections Grid - Minimal */}
         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {specializations.slice(6, 12).map(spec => (
              <div key={spec.id} className="group bg-white p-6 rounded-3xl border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all text-center flex flex-col items-center justify-center min-h-[180px]">
                 <div className="w-12 h-12 rounded-2xl mb-4 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform" style={{ backgroundColor: `var(${spec.colorVar})` }}>
                    <span className="font-serif text-2xl italic font-bold">{spec.name[0]}</span>
                 </div>
                 <h4 className="font-black text-xs uppercase tracking-wider text-slate-900 mb-2">{spec.name}</h4>
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-[--color-brand-primary] transition-colors">3 nowe art.</span>
              </div>
            ))}
         </div>

      </main>

      <Footer />
    </div>
  );
}