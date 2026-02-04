import { Header } from "@/components/Layout";
import { Footer } from "@/components/Footer";
import { NewsCard } from "@/components/NewsCard";
import { SectionHeader } from "@/components/SectionHeader";
import { articles, specializations } from "@/lib/data";
import { SpecializationModule } from "@/components/SpecializationModule";
import { OncologyBento, NeurologyBento, CardiologyBento, DiabetologyBento } from "@/components/BentoSpecialization";
import { PulmonologyBento, RheumatologyBento, GastroenterologyBento, DermatologyBento, PsychiatryBento, EndocrinologyBento } from "@/components/StandardBentoSpecialization";
import { EditorialClassicBento, NewsWireBento, MediaLightBento, OpinionColumnBento } from "@/components/CompactBentoSpecialization";

export default function Home() {
  // Helpers to get data
  const breakingNews = articles.find(a => a.id === "1") || articles[0];
  // Select 4 articles for the side grid, skipping the opinion piece (id: 5)
  const secondaryNews = [articles[1], articles[2], articles[3], articles[5]];
  const opinionNews = articles.find(a => a.type === "opinion") || articles[4];
  const listNews = articles.slice(5, 8);
  
  // Create a placeholder list for other sections since we don't have infinite mock data
  const placeholderNews = (category: any, count: number = 2) => Array.from({ length: count }).map((_, i) => ({
    ...articles[(i % articles.length)], 
    id: `${category.id}-${i}`, 
    title: i % 2 === 0 
      ? `Nowe wytyczne w dziedzinie ${category.name.toLowerCase()}: Standardy 2026 i perspektywy rozwoju` 
      : `Raport specjalny: Przyszłość leczenia w ${category.name.toLowerCase()} - analiza przypadków`,
    category: category,
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  }));

  // Helper to generate enough articles for Bento grids
  const getBentoArticles = (category: any, count: number) => {
    return Array.from({ length: count }).map((_, i) => ({
      ...articles[i % articles.length],
      id: `${category.id}-bento-${i}`,
      title: i === 0 ? `Przełom w ${category.name.toLowerCase()}: Nowe terapie 2026` : articles[i % articles.length].title,
      category: category
    }));
  };

  return (
    <div className="min-h-screen bg-[--color-surface-off-white] flex flex-col font-sans">
      <Header />

      <main className="flex-1 w-full px-2 pt-36 pb-12">
        
        {/* HERO SECTION - 2026 Split Layout */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          {/* Main Hero Story (Left - 7 cols) */}
          <div className="lg:col-span-7 h-full min-h-[500px]">
            <NewsCard article={breakingNews} variant="hero" className="h-full shadow-2xl shadow-slate-200/50" />
          </div>
          
          {/* Side Stories (Right - 5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Top Row: Two Vertical Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
               {secondaryNews.map(article => (
                 <NewsCard key={article.id} article={article} variant="compact" className="h-full bg-white rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl" />
               ))}
            </div>
            
            {/* Bottom Row: Modules */}
            <div className="grid grid-cols-2 gap-4">
               {/* Market Module */}
               <div className="bg-slate-900 text-white p-6 rounded-[1.5rem] flex flex-col justify-between shadow-xl relative overflow-hidden group h-40">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-rose-600 blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 z-10">Giełda Medyczna</span>
                  <div className="z-10">
                    <div className="text-3xl font-black text-white mb-1 flex items-center gap-2 tracking-tight">
                      WIG-LEKI <span className="text-xs bg-emerald-500 text-white px-1.5 py-0.5 rounded font-bold">+2.4%</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">Ostatnia sesja: 14:03</span>
                  </div>
               </div>

               {/* Upcoming Event Module */}
               <div className="bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-xl flex flex-col justify-between group hover:border-rose-100 transition-colors h-40">
                  <div className="flex items-center justify-between mb-2">
                     <span className="text-[10px] font-bold uppercase tracking-widest text-[--color-brand-primary]">Webinar</span>
                     <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 leading-tight mb-1 group-hover:text-rose-700 transition-colors line-clamp-2">Nowe standardy w kardiologii</h4>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wide mt-1 block">Jutro, 18:00</span>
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

        {/* --- PREMIUM BENTO GRID SPECIALIZATIONS (Level 1) --- */}
        <div className="space-y-12 mb-24">
           
           <div className="flex items-center justify-center gap-4 mb-8">
              <span className="w-8 h-px bg-slate-300"></span>
              <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Przegląd Specjalizacji Premium</h2>
              <span className="w-8 h-px bg-slate-300"></span>
           </div>

           {/* ROW 1: Oncology + Neurology */}
           <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-12">
             <OncologyBento 
               specialization={specializations[0]} 
               articles={getBentoArticles(specializations[0], 7)} 
               heroImage="/images/hero-oncology.jpg" 
             />
             <NeurologyBento 
               specialization={specializations[2]} 
               articles={getBentoArticles(specializations[2], 8)} 
               heroImage="/images/hero-neurology.jpg" 
             />
           </div>
           
           {/* ROW 2: Cardiology + Diabetology */}
           <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-12">
             <CardiologyBento 
               specialization={specializations[1]} 
               articles={getBentoArticles(specializations[1], 5)} 
               heroImage="/images/hero-cardiology.jpg" 
             />
             <DiabetologyBento 
               specialization={specializations[3]} 
               articles={getBentoArticles(specializations[3], 7)} 
               heroImage="/images/hero-diabetology.jpg" 
             />
           </div>

        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-16"></div>

        {/* LEVEL 2: STANDARD MODULES (3 per row) */}
        <div className="mb-20">
           <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 ml-2">Pozostałe Specjalizacje</h3>
           <section className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-12">
              <PulmonologyBento specialization={specializations[4]} articles={getBentoArticles(specializations[4], 7)} heroImage="/images/bento-pulmonology.jpg" />
              <RheumatologyBento specialization={specializations[5]} articles={getBentoArticles(specializations[5], 7)} heroImage="/images/bento-rheumatology.jpg" />
              <GastroenterologyBento specialization={specializations[6]} articles={getBentoArticles(specializations[6], 7)} heroImage="/images/bento-gastroenterology.jpg" />
              <DermatologyBento specialization={specializations[7]} articles={getBentoArticles(specializations[7], 5)} heroImage="/images/bento-dermatology.jpg" />
              <PsychiatryBento specialization={specializations[8]} articles={getBentoArticles(specializations[8], 7)} heroImage="/images/bento-psychiatry.jpg" />
              <EndocrinologyBento specialization={specializations[9]} articles={getBentoArticles(specializations[9], 6)} heroImage="/images/bento-endocrinology.jpg" />
           </section>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-16"></div>

        {/* LEVEL 3: COMPACT MODULES (4 per row - TVM24 STYLE) */}
        <section className="mb-24">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
             
             {/* Row 1 */}
             <EditorialClassicBento 
               specialization={specializations[10]} 
               articles={getBentoArticles(specializations[10], 4)} 
               heroImage="/images/bento-infectious.jpg" 
             />
             
             <NewsWireBento 
               specialization={specializations[11]} 
               articles={getBentoArticles(specializations[11], 5)} 
               heroImage="/images/bento-hematology.jpg" 
             />
             
             <MediaLightBento 
               specialization={specializations[12]} 
               articles={getBentoArticles(specializations[12], 4)} 
               heroImage="/images/bento-nephrology.jpg" 
             />
             
             <OpinionColumnBento 
               specialization={specializations[13]} 
               articles={getBentoArticles(specializations[13], 4)} 
               heroImage="/images/bento-anesthesiology.jpg" 
             />
             
             {/* Row 2 */}
             <MediaLightBento 
               specialization={specializations[14]} 
               articles={getBentoArticles(specializations[14], 4)} 
               heroImage="/images/bento-allergology.jpg" 
             />
             
             <EditorialClassicBento 
               specialization={specializations[15]} 
               articles={getBentoArticles(specializations[15], 4)} 
               heroImage="/images/bento-urology.jpg" 
             />
             
             <OpinionColumnBento 
               specialization={specializations[16]} 
               articles={getBentoArticles(specializations[16], 4)} 
               heroImage="/images/bento-ophthalmology.jpg" 
             />
             
             <NewsWireBento 
               specialization={specializations[17]} 
               articles={getBentoArticles(specializations[17], 5)} 
               heroImage="/images/bento-gynecology.jpg" 
             />
             
             {/* Row 3 (Partial - 2 items) */}
             <NewsWireBento 
               specialization={specializations[18]} 
               articles={getBentoArticles(specializations[18], 5)} 
               heroImage="/images/bento-orthopedics.jpg" 
             />
             
             <EditorialClassicBento 
               specialization={specializations[19]} 
               articles={getBentoArticles(specializations[19], 4)} 
               heroImage="/images/bento-laryngology.jpg" 
             />

           </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}