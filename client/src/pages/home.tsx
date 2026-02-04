import { Header, Footer } from "@/components/Layout";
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
      category: category,
      // Default image if needed, though we'll try to use specific ones
      image: "/images/news-hospital.png" 
    },
    {
       ...articles[7],
       id: `${category.id}-2`,
       title: `Raport specjalny: Przyszłość leczenia w ${category.name.toLowerCase()}`,
       category: category,
       image: "/images/news-lab.png"
    }
  ];

  // Specific data for requested sections
  const diabetologiaSpec = specializations[2]; // Diabetologia
  const reumatologiaSpec = specializations[5]; // Reumatologia
  const neurologiaSpec = specializations[3];   // Neurologia
  const pulmonologiaSpec = specializations[4]; // Pulmonologia

  return (
    <div className="min-h-screen bg-[--color-surface-off-white] flex flex-col font-sans">
      <Header />

      <main className="flex-1 w-full max-w-[1600px] mx-auto px-2 md:px-4 pt-36 pb-12">
        
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mb-8 lg:mb-12">
          {/* Main Story (Left - 7 cols) */}
          <div className="lg:col-span-7 h-full min-h-[450px]">
            <NewsCard article={breakingNews} variant="hero" className="h-full shadow-lg" />
          </div>
          
          {/* Side Stories (Right - 5 cols) */}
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
                <NewsCard article={{...listNews[0], id: "extra1", title: "Zmiany w refundacji leków kardiologicznych od 1 marca"}} variant="list" />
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

        {/* FEATURED SPECIALIZATIONS - NEW 2026 LAYOUT */}
        {/* We use a complex grid to feature the 4 requested sections distinctively */}
        <div className="space-y-16">
          
          {/* Row 1: DIABETOLOGIA (Focus: Data/Tech) & REUMATOLOGIA (Focus: Visual) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* DIABETOLOGIA - Tech/Modern Layout */}
            <div className="group rounded-3xl bg-white border border-slate-100 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
               <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                  <SectionHeader title={diabetologiaSpec.name} colorVar={diabetologiaSpec.colorVar} className="mb-0" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-white px-2 py-1 rounded-md border border-slate-100">Info Med</span>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-5 h-full">
                  <div className="md:col-span-3 p-6 flex flex-col justify-between relative">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-spec-diabetologia)] opacity-5 rounded-bl-full pointer-events-none"></div>
                     <div>
                        <NewsCard article={{...articles[5], image: undefined}} variant="compact" className="shadow-none border-0 p-0 mb-4" />
                        <h3 className="text-2xl font-black text-slate-900 leading-tight mb-3 group-hover:text-[var(--color-spec-diabetologia)] transition-colors">
                           {articles[5].title}
                        </h3>
                        <p className="text-slate-500 font-serif leading-relaxed line-clamp-3 mb-4">{articles[5].excerpt}</p>
                     </div>
                     <div className="flex gap-2 mt-4">
                        <div className="h-1 flex-1 bg-[var(--color-spec-diabetologia)] opacity-20 rounded-full overflow-hidden">
                           <div className="h-full w-2/3 bg-[var(--color-spec-diabetologia)] animate-[shimmer_2s_infinite]"></div>
                        </div>
                     </div>
                  </div>
                  <div className="md:col-span-2 relative min-h-[200px] md:min-h-0">
                     <img src="/images/news-lab.png" alt="Diabetologia" className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                     <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-spec-diabetologia)] to-transparent opacity-40 mix-blend-multiply"></div>
                     <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl border border-white/50 shadow-lg">
                        <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">Raport 2026</div>
                        <div className="text-sm font-bold text-slate-900">Nowe sensory glikemii</div>
                     </div>
                  </div>
               </div>
            </div>

            {/* REUMATOLOGIA - Editorial/Visual Layout */}
            <div className="group rounded-3xl bg-slate-900 text-white overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 relative">
               <div className="absolute inset-0">
                  <img src="/images/doctor-1.png" alt="Reumatologia" className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent"></div>
               </div>
               <div className="relative p-8 h-full flex flex-col justify-between z-10">
                  <div className="flex justify-between items-start">
                     <SectionHeader title={reumatologiaSpec.name} colorVar={reumatologiaSpec.colorVar} className="mb-0 text-white" />
                  </div>
                  <div className="max-w-md mt-12">
                     <span className="inline-block px-3 py-1 mb-4 text-[10px] font-black uppercase tracking-widest bg-[var(--color-spec-reumatologia)] text-white rounded-full">
                        Przełom w leczeniu
                     </span>
                     <h3 className="text-3xl md:text-4xl font-black leading-[1.1] mb-4">
                        {articles[6].title}
                     </h3>
                     <p className="text-slate-300 font-serif text-lg leading-relaxed mb-6 border-l-2 border-[var(--color-spec-reumatologia)] pl-4">
                        {articles[6].excerpt}
                     </p>
                     <div className="flex flex-col gap-3">
                        {placeholderNews(reumatologiaSpec).slice(0, 2).map((a, i) => (
                           <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                              <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-spec-reumatologia)]"></div>
                              <span className="text-sm font-medium text-slate-200 line-clamp-1">{a.title}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

          </div>

          {/* Row 2: NEUROLOGIA (Wide Hero) & PULMONOLOGIA (Sidebar) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
             
             {/* NEUROLOGIA - Wide Cinematic */}
             <div className="lg:col-span-8 group relative rounded-3xl overflow-hidden shadow-xl min-h-[400px]">
                <div className="absolute inset-0">
                   <img src="/images/news-dna.png" alt="Neurologia" className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent"></div>
                </div>
                <div className="absolute top-0 left-0 p-8">
                   <SectionHeader title={neurologiaSpec.name} colorVar={neurologiaSpec.colorVar} className="mb-0 text-white bg-black/30 backdrop-blur-md px-4 py-2 rounded-lg inline-block" />
                </div>
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-10">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                      <div>
                         <h3 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4 drop-shadow-lg">
                            Nowe ścieżki neuronowe: Mapa mózgu 2026
                         </h3>
                         <p className="text-slate-200 font-serif text-lg leading-relaxed mb-6">
                            Największy w historii projekt mapowania połączeń synaptycznych wchodzi w decydującą fazę.
                         </p>
                         <button className="px-6 py-3 bg-[var(--color-spec-neurologia)] text-white font-bold uppercase tracking-wider rounded-lg hover:bg-white hover:text-[var(--color-spec-neurologia)] transition-all">
                            Czytaj Raport
                         </button>
                      </div>
                      <div className="hidden md:grid grid-cols-2 gap-4">
                         {placeholderNews(neurologiaSpec).slice(0, 2).map((a, i) => (
                            <div key={i} className="bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10 hover:border-[var(--color-spec-neurologia)] transition-colors">
                               <h5 className="text-white font-bold text-sm leading-snug mb-2">{a.title}</h5>
                               <span className="text-[10px] text-slate-400 uppercase tracking-wider">Neurologia</span>
                            </div>
                         ))}
                      </div>
                   </div>
                </div>
             </div>

             {/* PULMONOLOGIA - Vertical Clean */}
             <div className="lg:col-span-4 flex flex-col h-full bg-white rounded-3xl border border-slate-100 shadow-lg overflow-hidden">
                <div className="p-6 bg-[color-mix(in_srgb,var(--color-spec-pulmonologia),white_95%)]">
                   <SectionHeader title={pulmonologiaSpec.name} colorVar={pulmonologiaSpec.colorVar} className="mb-2" />
                   <p className="text-xs text-slate-500 font-medium">Aktualizacje i standardy oddechowe</p>
                </div>
                <div className="flex-1 p-6 flex flex-col gap-6">
                   <div className="relative rounded-2xl overflow-hidden aspect-video shadow-md group">
                      <img src="/images/hero-conference.png" alt="Pulmonologia" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur p-3 m-2 rounded-lg text-center shadow-sm">
                         <span className="text-xs font-black text-slate-900 uppercase">Kongres Astmatologiczny</span>
                      </div>
                   </div>
                   <div className="flex-1 flex flex-col gap-4">
                      {placeholderNews(pulmonologiaSpec).map((a, i) => (
                         <div key={i} className="flex gap-4 items-start group/item">
                            <span className="text-2xl font-black text-slate-200 group-hover/item:text-[var(--color-spec-pulmonologia)] transition-colors">0{i+1}</span>
                            <div>
                               <h5 className="font-bold text-slate-800 leading-snug group-hover/item:text-[var(--color-spec-pulmonologia)] transition-colors cursor-pointer">{a.title}</h5>
                               <span className="text-xs text-slate-400 mt-1 block">Wczoraj, 14:30</span>
                            </div>
                         </div>
                      ))}
                   </div>
                   <button className="w-full py-3 border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-colors">
                      Zobacz więcej
                   </button>
                </div>
             </div>
             
          </div>

        </div>

        {/* Other Specializations as compact list */}
         <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6 pt-12 border-t border-slate-200">
            {specializations.filter(s => !['diabetologia', 'reumatologia', 'neurologia', 'pulmonologia'].includes(s.slug)).slice(0, 8).map(spec => (
              <div key={spec.id} className="border-t-4 pt-4 hover:-translate-y-1 transition-transform duration-300" style={{ borderColor: `var(${spec.colorVar})` }}>
                 <h4 className="font-bold text-sm uppercase mb-3" style={{ color: `var(${spec.colorVar})` }}>{spec.name}</h4>
                 <div className="flex flex-col gap-3">
                    <NewsCard article={{...articles[2], title: `Nowoczesna diagnostyka w ${spec.name.toLowerCase()}`, category: spec}} variant="list" className="border-0 p-0" />
                 </div>
              </div>
            ))}
         </div>

      </main>

      <Footer />
    </div>
  );
}