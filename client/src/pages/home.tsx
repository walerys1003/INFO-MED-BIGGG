import { Header } from "@/components/Layout";
import { Footer } from "@/components/Footer";
import { NewsCard } from "@/components/NewsCard";
import { SectionHeader } from "@/components/SectionHeader";
import { articles, specializations } from "@/lib/data";
import { SpecializationModule } from "@/components/SpecializationModule";
import { OncologyBento, NeurologyBento, CardiologyBento, DiabetologyBento } from "@/components/BentoSpecialization";
import { PulmonologyBento, RheumatologyBento, GastroenterologyBento, DermatologyBento, PsychiatryBento, EndocrinologyBento } from "@/components/StandardBentoSpecialization";
import { 
  EditorialClassicBento, 
  NewsWireBento, 
  MediaFocusBento, 
  OpinionColumnBento,
  StatFocusBento,
  ProfileCardBento,
  TimelineBento,
  GalleryGridBento,
  QuoteBigBento,
  DownloadResourceBento,
  LiveFeedBento,
  EventCalendarBento
} from "@/components/CompactBentoSpecialization";

export default function Home() {
  // Helpers to get data
  const breakingNews = articles.find(a => a.id === "1") || articles[0];
  const secondaryNews = [articles[1], articles[2]];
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

        {/* LEVEL 3: COMPACT MODULES (4 per row - MAX DIVERSITY) */}
        <div className="mb-24">
           <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 ml-2">Strefa Specjalistyczna</h3>
           <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             
             {/* 1. INFEKCJOLOGIA - Editorial Classic */}
             <EditorialClassicBento 
               specialization={specializations[10]} 
               articles={getBentoArticles(specializations[10], 4)} 
               heroImage="/images/bento-infectious.jpg" 
             />
             
             {/* 2. HEMATOLOGIA - News Wire */}
             <NewsWireBento 
               specialization={specializations[11]} 
               articles={getBentoArticles(specializations[11], 5)} 
               heroImage="" 
             />
             
             {/* 3. NEFROLOGIA - Media Focus */}
             <MediaFocusBento 
               specialization={specializations[12]} 
               articles={getBentoArticles(specializations[12], 4)} 
               heroImage="/images/bento-nephrology.jpg" 
             />
             
             {/* 4. ANESTEZJOLOGIA - Opinion Column */}
             <OpinionColumnBento 
               specialization={specializations[13]} 
               articles={getBentoArticles(specializations[13], 4)} 
               heroImage="" 
             />
             
             {/* 5. ALERGOLOGIA - Stat Focus */}
             <StatFocusBento 
               specialization={specializations[14]} 
               articles={getBentoArticles(specializations[14], 4)} 
               heroImage="" 
             />
             
             {/* 6. UROLOGIA - Profile Card */}
             <ProfileCardBento 
               specialization={specializations[15]} 
               articles={getBentoArticles(specializations[15], 4)} 
               heroImage="" 
             />
             
             {/* 7. OFTALMOLOGIA - Timeline */}
             <TimelineBento 
               specialization={specializations[16]} 
               articles={getBentoArticles(specializations[16], 4)} 
               heroImage="" 
             />
             
             {/* 8. GINEKOLOGIA - Gallery Grid */}
             <GalleryGridBento 
               specialization={specializations[17]} 
               articles={getBentoArticles(specializations[17], 5)} 
               heroImage="" 
             />
             
             {/* 9. ORTOPEDIA - Quote Big */}
             <QuoteBigBento 
               specialization={specializations[18]} 
               articles={getBentoArticles(specializations[18], 5)} 
               heroImage="" 
             />
             
             {/* 10. LARYNGOLOGIA - Download Resource */}
             <DownloadResourceBento 
               specialization={specializations[19]} 
               articles={getBentoArticles(specializations[19], 4)} 
               heroImage="" 
             />

             {/* 11. CHIRURGIA - Live Feed (New) */}
             <LiveFeedBento 
               specialization={specializations[20]} 
               articles={getBentoArticles(specializations[20], 4)} 
               heroImage="" 
             />

             {/* 12. RADIOLOGIA - Event Calendar (New) */}
             <EventCalendarBento 
               specialization={specializations[21]} 
               articles={getBentoArticles(specializations[21], 4)} 
               heroImage="" 
             />

           </section>
        </div>

      </main>

      <Footer />
    </div>
  );
}