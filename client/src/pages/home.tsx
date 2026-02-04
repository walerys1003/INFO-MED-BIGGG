import { Header, Footer } from "@/components/Layout";
import { NewsCard } from "@/components/NewsCard";
import { SectionHeader } from "@/components/SectionHeader";
import { articles, specializations, Article } from "@/lib/data";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { User, ArrowRight } from "lucide-react";

export default function Home() {
  // Helpers to get data
  const breakingNews = articles.find(a => a.id === "1") || articles[0];
  const secondaryNews = [articles[1], articles[2]];
  const opinionNews = articles.find(a => a.type === "opinion") || articles[4];
  const listNews = articles.slice(5, 8);
  
  // Custom hero article as per layout spec
  const heroArticle: Article = {
    id: "hero-gene",
    title: "Przełomowe badanie terapii genowej w leczeniu niewydolności serca",
    excerpt: "Nowatorska metoda edycji genów daje nadzieję pacjentom ze schyłkową niewydolnością serca. Pierwsze wyniki badań klinicznych przekraczają oczekiwania.",
    category: specializations[1], // Kardiologia
    image: "/images/hero-gene-therapy.png",
    date: "12 min",
    type: "article",
    isBreaking: false,
    author: {
      name: "Prof. J. Kowalski",
      title: "Kardiolog",
      avatar: "/images/doctor-1.png"
    }
  };
  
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

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-6 py-8 mt-40 md:mt-48">
        
        {/* HERO CAROUSEL SECTION - Full Width Aspect Ratio 21/9 */}
        <section className="mb-16">
          <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/20 group">
             {/* Background Image */}
             <img 
               src={heroArticle.image} 
               alt={heroArticle.title}
               className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
             />
             
             {/* Gradient Overlay as per spec */}
             <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
             
             {/* Content Overlay */}
             <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full max-w-4xl z-10">
                {/* Badge */}
                <span 
                  className="inline-flex items-center px-3 py-1 text-xs font-black text-white uppercase tracking-widest rounded-full backdrop-blur-md border border-white/20 shadow-lg mb-6"
                  style={{ backgroundColor: `color-mix(in srgb, var(${heroArticle.category.colorVar}), transparent 20%)` }}
                >
                  <span className="w-2 h-2 rounded-full bg-white mr-2 animate-pulse"></span>
                  {heroArticle.category.name}
                </span>
                
                {/* Title - Hero Text Size */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 drop-shadow-lg tracking-tight">
                  {heroArticle.title}
                </h1>
                
                {/* Meta Data Row */}
                <div className="flex flex-wrap items-center gap-4 text-white/90 font-medium text-sm md:text-base">
                   <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-sm">
                     Poziom Dowodów: <span className="font-bold text-emerald-400">A (Najwyższy)</span>
                   </span>
                   <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-sm flex items-center">
                     <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span>
                     {heroArticle.date} temu
                   </span>
                   <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-sm flex items-center">
                     <User className="w-4 h-4 mr-2 opacity-80" />
                     {heroArticle.author?.name}
                   </span>
                </div>
             </div>
             
             {/* Carousel Dots */}
             <div className="absolute bottom-8 right-8 md:right-12 flex gap-3 z-20">
               <button className="w-3 h-3 rounded-full bg-white transition-all scale-125 shadow-glow"></button>
               <button className="w-3 h-3 rounded-full bg-white/30 hover:bg-white transition-all"></button>
               <button className="w-3 h-3 rounded-full bg-white/30 hover:bg-white transition-all"></button>
               <button className="w-3 h-3 rounded-full bg-white/30 hover:bg-white transition-all"></button>
             </div>
          </div>
        </section>
        
        {/* NEW SECTION 7.2: Specializations Grid 4x5 */}
        <section className="mb-20">
           <div className="flex items-center justify-between mb-8 pb-4 border-b border-[--color-border-strong] relative">
              <div className="absolute bottom-[-1px] left-0 h-[3px] w-24 bg-[--color-brand-primary] rounded-full"></div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-[--color-text-primary] flex items-center gap-2">
                SPECJALIZACJE MEDYCZNE
              </h2>
              <a href="#" className="text-sm font-bold text-[--color-brand-primary] hover:text-[--color-brand-dark] flex items-center gap-1 group uppercase tracking-wide">
                Zobacz wszystkie <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {specializations.map((spec) => (
                <a 
                  key={spec.id} 
                  href={`#${spec.slug}`}
                  className="group relative flex flex-col items-center justify-center p-6 bg-white rounded-xl border border-slate-200 hover:border-[--color-brand-primary] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                >
                   {/* Background Glow on Hover */}
                   <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                   
                   {/* Icon */}
                   <div className="relative mb-3 w-12 h-12 flex items-center justify-center rounded-full bg-slate-50 group-hover:bg-white transition-colors duration-300 shadow-sm border border-slate-100">
                      {spec.icon && <spec.icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" style={{ color: `var(${spec.colorVar})` }} />}
                   </div>
                   
                   {/* Name */}
                   <h3 className="relative text-sm font-bold uppercase tracking-wider text-[--color-text-secondary] group-hover:text-[--color-text-primary] mb-1.5 text-center">
                     {spec.name}
                   </h3>
                   
                   {/* Article Count */}
                   <span 
                     className="relative text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 group-hover:bg-[--color-brand-primary] group-hover:text-white transition-colors duration-300"
                   >
                     {spec.articleCount} art.
                   </span>
                   
                   {/* Top Highlight Bar */}
                   <div className="absolute top-0 left-0 w-full h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" style={{ backgroundColor: `var(${spec.colorVar})` }} />
                </a>
              ))}
           </div>
        </section>

        {/* SECONDARY NEWS GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <NewsCard article={articles[0]} variant="standard" className="h-full" />
            <NewsCard article={articles[1]} variant="standard" className="h-full" />
          </div>
          
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-[--color-surface-white] rounded-xl border border-slate-200 p-6 shadow-sm">
               <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
                 <h4 className="font-bold text-sm uppercase tracking-wider text-[--color-text-secondary]">Najnowsze</h4>
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
               </div>
               <div className="flex flex-col gap-4">
                  {listNews.map((news, i) => (
                    <NewsCard key={i} article={news} variant="list" className="px-0 py-2" />
                  ))}
               </div>
            </div>
            
            {/* Promo Box */}
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white shadow-xl">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[--color-brand-primary] opacity-20 blur-3xl rounded-full transform translate-x-10 -translate-y-10"></div>
               <span className="relative z-10 text-[10px] font-black uppercase tracking-widest text-[--color-brand-light] mb-2 block">Wydarzenie Roku</span>
               <h3 className="relative z-10 text-xl font-bold leading-tight mb-6">Forum Ochrony Zdrowia 2026: Przyszłość Medycyny</h3>
               <button className="relative z-10 px-5 py-2.5 bg-white text-slate-900 text-xs font-bold uppercase rounded hover:bg-slate-100 transition-colors w-full shadow-lg">
                 Zarejestruj się
               </button>
            </div>
          </div>
        </section>

        {/* OPINION & ANALYSIS SECTION */}
        <section className="mb-20">
           <SectionHeader title="Analizy i Opinie" colorVar="--color-spec-psychiatria" />
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <NewsCard article={opinionNews} variant="opinion" />
              <NewsCard article={{...opinionNews, id: "op2", title: "Etyka AI w diagnostyce obrazowej: nowe wyzwania", author: {name: "Dr hab. Anna Nowak", title: "Radiolog", avatar: "/images/doctor-2.png"}}} variant="opinion" />
              <NewsCard article={{...opinionNews, id: "op3", title: "System ochrony zdrowia a starzejące się społeczeństwo", author: {name: "Prof. Jan Kowalski", title: "Ekonomista", avatar: "/images/doctor-1.png"}}} variant="opinion" />
           </div>
        </section>
        
        {/* Full Width Banner */}
         <div className="my-8 relative overflow-hidden rounded-2xl bg-slate-900 py-16 px-6 text-center isolate">
            <div className="absolute inset-0 bg-gradient-to-r from-[--color-brand-primary] to-slate-900 opacity-90 z-0"></div>
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500 opacity-20 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs font-bold text-white mb-6 uppercase tracking-widest">Newsletter Premium</span>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-tight">Dołącz do liderów medycyny</h2>
              <p className="text-lg text-slate-200 mb-8 font-serif leading-relaxed">Otrzymuj spersonalizowany przegląd prasy medycznej z Twojej specjalizacji codziennie o 6:00 rano.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                 <input type="email" placeholder="Twój służbowy e-mail" className="px-5 py-3.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-slate-400 w-full focus:outline-none focus:bg-white/20 focus:border-white/50 transition-all font-medium" />
                 <button className="bg-white text-[--color-brand-primary] font-bold uppercase px-8 py-3.5 rounded-lg hover:bg-slate-100 transition-colors shadow-lg shadow-black/20 whitespace-nowrap">Subskrybuj</button>
              </div>
            </div>
         </div>

        {/* Remaining Sections Grid */}
         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {specializations.slice(6, 14).map(spec => (
              <div key={spec.id} className="group border-t-2 pt-6 hover:border-[--color-brand-primary] transition-colors duration-300" style={{ borderColor: `color-mix(in srgb, var(${spec.colorVar}), transparent 80%)` }}>
                 <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: `var(${spec.colorVar})` }}></div>
                    <h4 className="font-bold text-sm uppercase tracking-wide text-[--color-text-secondary] group-hover:text-[--color-text-primary] transition-colors">{spec.name}</h4>
                 </div>
                 <div className="flex flex-col gap-4">
                    <NewsCard article={{...articles[2], title: `Nowoczesna diagnostyka w ${spec.name.toLowerCase()}`, category: spec}} variant="list" className="border-0 p-0 hover:bg-transparent px-0" />
                    <NewsCard article={{...articles[0], title: `Wytyczne 2026: ${spec.name}`, category: spec}} variant="list" className="border-0 p-0 hover:bg-transparent px-0" />
                 </div>
              </div>
            ))}
         </div>

      </main>

      <Footer />
    </div>
  );
}
