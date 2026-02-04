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

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-6 pt-40 pb-12">
        
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          {/* Main Story (Left - 8 cols) */}
          <div className="lg:col-span-8">
            <NewsCard article={breakingNews} variant="hero" className="h-full" />
          </div>
          
          {/* Side Stories (Right - 4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {secondaryNews.map(article => (
              <NewsCard key={article.id} article={article} variant="standard" />
            ))}
            
            {/* Promo / Ad Space / Quote */}
            <div className="bg-[--color-brand-primary] p-6 text-white flex flex-col justify-center">
              <span className="text-xs font-bold uppercase opacity-70 mb-2">Wydarzenie Roku</span>
              <h3 className="text-xl font-bold leading-tight mb-4">Forum Ochrony Zdrowia 2026</h3>
              <button className="self-start px-4 py-2 border border-white/40 text-xs font-bold uppercase hover:bg-white hover:text-[--color-brand-primary] transition-all">
                Zarejestruj się
              </button>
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

        {/* SPECIALIZATION SECTIONS (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {/* Column 1 */}
          <div className="flex flex-col gap-12">
            <section>
              <SectionHeader title={specializations[0].name} colorVar={specializations[0].colorVar} />
              <div className="flex flex-col gap-6">
                <NewsCard article={articles[1]} variant="standard" />
                <NewsCard article={articles[3]} variant="list" />
              </div>
            </section>
            
            <section>
              <SectionHeader title={specializations[3].name} colorVar={specializations[3].colorVar} />
              <div className="flex flex-col gap-6">
                 {placeholderNews(specializations[3]).map(a => (
                   <NewsCard key={a.id} article={a} variant={a.id.includes("1") ? "standard" : "list"} />
                 ))}
              </div>
            </section>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-12">
             <section>
              <SectionHeader title={specializations[1].name} colorVar={specializations[1].colorVar} />
              <div className="flex flex-col gap-6">
                <NewsCard article={articles[0]} variant="standard" />
                 <NewsCard article={{...listNews[0], category: specializations[1]}} variant="list" />
              </div>
            </section>
            
            <section>
              <SectionHeader title={specializations[4].name} colorVar={specializations[4].colorVar} />
              <div className="flex flex-col gap-6">
                 {placeholderNews(specializations[4]).map(a => (
                   <NewsCard key={a.id} article={a} variant={a.id.includes("1") ? "standard" : "list"} />
                 ))}
              </div>
            </section>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-12">
             <section>
              <SectionHeader title={specializations[2].name} colorVar={specializations[2].colorVar} />
              <div className="flex flex-col gap-6">
                <NewsCard article={articles[5]} variant="standard" />
                 <NewsCard article={{...listNews[1], category: specializations[2]}} variant="list" />
              </div>
            </section>
            
            <section>
              <SectionHeader title={specializations[5].name} colorVar={specializations[5].colorVar} />
              <div className="flex flex-col gap-6">
                 {placeholderNews(specializations[5]).map(a => (
                   <NewsCard key={a.id} article={a} variant={a.id.includes("1") ? "standard" : "list"} />
                 ))}
              </div>
            </section>
          </div>
        </div>
        
        {/* Full Width Banner */}
         <div className="my-16 bg-gradient-to-r from-[--color-brand-primary] to-[--color-brand-dark] py-12 px-6 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/medical-icons.png')]"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl font-black mb-4">DOŁĄCZ DO 20,000 LEKARZY</h2>
              <p className="text-lg opacity-90 mb-8 font-serif">Otrzymuj spersonalizowany przegląd prasy medycznej z Twojej specjalizacji codziennie rano.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <input type="email" placeholder="Adres e-mail" className="px-6 py-3 rounded text-[--color-text-primary] w-full sm:w-80" />
                 <button className="bg-[--color-text-primary] text-white font-bold uppercase px-8 py-3 rounded hover:bg-black transition-colors">Zapisz się</button>
              </div>
            </div>
         </div>

        {/* Remaining Sections Grid */}
         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {specializations.slice(6, 14).map(spec => (
              <div key={spec.id} className="border-t-4 pt-4" style={{ borderColor: `var(${spec.colorVar})` }}>
                 <h4 className="font-bold text-sm uppercase mb-3" style={{ color: `var(${spec.colorVar})` }}>{spec.name}</h4>
                 <div className="flex flex-col gap-3">
                    <NewsCard article={{...articles[2], title: `Nowoczesna diagnostyka w ${spec.name.toLowerCase()}`, category: spec}} variant="list" className="border-0 p-0" />
                    <NewsCard article={{...articles[0], title: `Wytyczne 2026: ${spec.name}`, category: spec}} variant="list" className="border-0 p-0" />
                 </div>
              </div>
            ))}
         </div>

      </main>

      <Footer />
    </div>
  );
}
