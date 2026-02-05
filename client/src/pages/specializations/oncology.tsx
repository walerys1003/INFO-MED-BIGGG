import { useState, useEffect } from "react";
import { Link } from "wouter";
import { 
  Bell, Search, User, Menu, Play, Activity, 
  TrendingUp, ArrowRight, ChevronRight, FileText, 
  Mic, Share2, Bookmark, Calendar, Clock,
  Microscope, Stethoscope, Pill, Brain
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Footer } from "@/components/Footer";

// Data for Oncology Page
const oncologyTrends = [
  { id: 1, title: "Immunoterapia CAR-T", growth: "+234%", color: "text-emerald-500" },
  { id: 2, title: "Terapie celowane EGFR", growth: "+89%", color: "text-emerald-500" },
  { id: 3, title: "Liquid biopsy", growth: "+67%", color: "text-emerald-500" },
  { id: 4, title: "Pembrolizumab adjuwant", growth: "+45%", color: "text-emerald-500" },
  { id: 5, title: "Rak płuca - NSCLC", growth: "+38%", color: "text-emerald-500" },
];

const partners = [
  { name: "Partner Medyczny 1", logo: "https://source.unsplash.com/random/200x100?logo,1" },
  { name: "Partner Naukowy", logo: "https://source.unsplash.com/random/200x100?logo,2" },
  { name: "Instytut Onkologii", logo: "https://source.unsplash.com/random/200x100?logo,3" },
];

const featuredArticles = [
  {
    id: 1,
    title: "Przełom w leczeniu raka płuca: Wyniki badania LAURA",
    excerpt: "Osimertinib w leczeniu uzupełniającym u pacjentów z nieoperacyjnym rakiem płuca w stopniu III z mutacją EGFR.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    category: "Rak Płuca",
    categoryColor: "bg-blue-600",
    date: "2 godz. temu",
    views: "1,234",
    readTime: "5 min"
  },
  {
    id: 2,
    title: "Nowe standardy w immunoterapii raka endometrium",
    excerpt: "Dostarlimab w połączeniu z chemioterapią zmienia paradygmat leczenia zaawansowanego raka trzonu macicy.",
    image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&q=80&w=800",
    category: "Ginekologia",
    categoryColor: "bg-pink-600",
    date: "4 godz. temu",
    views: "892",
    readTime: "7 min"
  },
  {
    id: 3,
    title: "Hematoonkologia 2026: Przyszłość terapii CAR-T",
    excerpt: "Analiza dostępności i skuteczności nowych terapii komórkowych w polskim systemie ochrony zdrowia.",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800",
    category: "Hematoonkologia",
    categoryColor: "bg-purple-600",
    date: "1 dzień temu",
    views: "2,105",
    readTime: "12 min"
  }
];

export default function OncologyPage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans selection:bg-rose-200 selection:text-rose-900">
      
      {/* 1. STICKY HEADER */}
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-white/90 backdrop-blur-md border-slate-200 shadow-sm py-2" 
          : "bg-white border-transparent py-4"
      )}>
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            
            {/* Logo Area */}
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="bg-[#C41E3A] text-white px-2 py-1 font-black text-xl tracking-tighter uppercase rounded-md shadow-sm group-hover:bg-[#8B0000] transition-colors">
                  TVM
                </div>
                <div className="flex flex-col -space-y-1">
                  <span className="text-slate-900 font-black text-xl tracking-tighter">24</span>
                </div>
              </Link>
              <div className="hidden md:flex items-center gap-3 pl-6 border-l border-slate-200">
                <div className="w-2 h-2 bg-[#C41E3A] rounded-full animate-pulse"></div>
                <span className="text-sm font-black uppercase tracking-widest text-[#C41E3A]">Onkologia</span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {['Aktualności', 'Eksperci', 'Video', 'Podcast', 'Case Study', 'Raporty', 'Wytyczne'].map((item) => (
                <a key={item} href="#" className="text-xs font-bold uppercase tracking-wide text-slate-600 hover:text-[#C41E3A] transition-colors">
                  {item}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-[#C41E3A] rounded-full border border-white"></span>
              </button>
              <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-bold uppercase tracking-wide hover:bg-[#C41E3A] transition-colors shadow-lg hover:shadow-[#C41E3A]/20">
                <User className="w-4 h-4" />
                <span>Strefa Lekarza</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-20">
        
        {/* 2. HERO SECTION - "ONCOLOGY COMMAND CENTER" */}
        <section className="max-w-[1400px] mx-auto px-4 md:px-6 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Main Dashboard (8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Header Card */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-rose-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                      Centrum Wiedzy
                    </span>
                    <span className="text-slate-400 text-xs font-mono">ID: ONCO-2026-X</span>
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-2">
                    INFO MED <span className="text-[#C41E3A]">ONKOLOGIA</span>
                  </h1>
                  <p className="text-lg text-slate-600 font-medium mb-8 max-w-2xl">
                    Centrum wiedzy onkologicznej dla polskich specjalistów. 
                    Najnowsze doniesienia, algorytmy terapeutyczne i analizy AI.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                    {[
                      { icon: FileText, count: 247, label: "Artykuły" },
                      { icon: Play, count: 89, label: "Video" },
                      { icon: Mic, count: 34, label: "Podcast" },
                      { icon: Activity, count: 156, label: "Infograf." },
                      { icon: Microscope, count: 12, label: "Eksperci" },
                    ].map((stat, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-100 rounded-2xl p-3 text-center hover:bg-white hover:shadow-md transition-all cursor-pointer group">
                        <stat.icon className="w-5 h-5 mx-auto mb-2 text-slate-400 group-hover:text-[#C41E3A] transition-colors" />
                        <div className="text-xl font-black text-slate-900 leading-none mb-1 font-mono">{stat.count}</div>
                        <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live & Trending Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Live Module */}
                <div className="bg-[#1A1A1A] rounded-3xl p-1 overflow-hidden shadow-2xl relative group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C41E3A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="bg-[#222] rounded-[20px] p-6 h-full flex flex-col justify-between relative z-10 border border-white/5">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="flex items-center gap-2 text-[#C41E3A] text-[10px] font-black uppercase tracking-widest">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                          </span>
                          Live Now
                        </span>
                        <span className="text-white/40 text-[10px] font-mono">156 widzów</span>
                      </div>
                      <h3 className="text-white text-xl font-bold mb-2 leading-tight">Immunoterapia 2026: Nowe perspektywy</h3>
                      <p className="text-white/60 text-xs mb-4">Webinar na żywo z prof. K. Nowakiem</p>
                    </div>
                    <button className="w-full bg-[#C41E3A] hover:bg-[#8B0000] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                      <Play className="w-3 h-3 fill-current" /> Dołącz do transmisji
                    </button>
                  </div>
                </div>

                {/* Trending Stats */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                    <TrendingUp className="w-4 h-4 text-[#C41E3A]" />
                    <span className="text-xs font-black uppercase tracking-widest text-slate-900">Trending w Onkologii</span>
                  </div>
                  <div className="space-y-4">
                    {oncologyTrends.map((trend, idx) => (
                      <div key={trend.id} className="flex items-center justify-between group cursor-pointer">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono font-bold text-slate-300 w-4">{idx + 1}.</span>
                          <span className="text-sm font-bold text-slate-700 group-hover:text-[#C41E3A] transition-colors">{trend.title}</span>
                        </div>
                        <span className={`text-xs font-mono font-bold ${trend.color} bg-emerald-50 px-1.5 py-0.5 rounded`}>{trend.growth}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                    <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors flex items-center justify-center gap-1 mx-auto">
                      Zobacz pełny raport <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>

            </div>

            {/* Right: Sidebar / Sticky (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Subscribe Box */}
              <div className="bg-[#C41E3A] rounded-3xl p-6 text-white shadow-xl shadow-red-900/20 relative overflow-hidden group h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-[50px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <h3 className="text-xl font-black mb-2">Bądź na bieżąco</h3>
                    <p className="text-white/80 text-xs mb-6">
                      Otrzymuj codzienne podsumowanie najważniejszych doniesień onkologicznych oraz alerty o nowych terapiach.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <input type="email" placeholder="Twój adres e-mail" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/50 text-sm focus:outline-none focus:bg-white/20 transition-colors" />
                    <button className="w-full bg-white text-[#C41E3A] py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-colors shadow-lg">
                      Zapisz się
                    </button>
                    <p className="text-[10px] text-white/40 text-center mt-2">
                      Dołącz do 12,400+ onkologów
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 2.5 PARTNERS STRIP */}
        <section className="max-w-[1400px] mx-auto px-4 md:px-6 mb-20">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
             <div className="flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="md:w-64 shrink-0 border-r border-slate-100 pr-8 mr-4">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-[#C41E3A] block mb-1">Strefa Partnera</span>
                 <h3 className="text-lg font-black text-slate-900 leading-tight">Partnerzy Strategiczni Onkologii</h3>
               </div>
               <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                  {/* Mock Logos */}
                  <div className="h-8 bg-slate-200 rounded animate-pulse"></div>
                  <div className="h-6 bg-slate-300 rounded animate-pulse w-[80%]"></div>
                  <div className="h-10 bg-slate-200 rounded animate-pulse w-[60%]"></div>
                  <div className="h-7 bg-slate-300 rounded animate-pulse"></div>
               </div>
               <div className="shrink-0 pl-8 border-l border-slate-100">
                  <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-[#C41E3A] flex items-center gap-1 transition-colors">
                    Współpraca <ArrowRight className="w-3 h-3" />
                  </button>
               </div>
             </div>
          </div>
        </section>

        {/* 3. NEWS FEED - BENTO GRID */}
        <section className="max-w-[1400px] mx-auto px-4 md:px-6 mb-20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Feed</span>
              <h2 className="text-3xl font-black text-slate-900">Najnowsze Doniesienia</h2>
            </div>
            <div className="flex gap-2">
              {['Wszystkie', 'Terapie', 'Badania', 'Refundacja'].map((filter, idx) => (
                <button 
                  key={filter} 
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold transition-all",
                    idx === 0 ? "bg-slate-900 text-white" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[minmax(300px,auto)]">
            
            {/* Main Featured Article - Large (2x2) */}
            <div className="md:col-span-2 md:row-span-2 group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 relative">
              <div className="absolute inset-0 z-0">
                 <img src={featuredArticles[0].image} alt={featuredArticles[0].title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 p-8 z-10">
                 <span className={cn("text-[10px] font-black uppercase tracking-widest text-white px-3 py-1 rounded-full mb-4 inline-block shadow-sm", featuredArticles[0].categoryColor)}>
                    {featuredArticles[0].category}
                 </span>
                 <h3 className="text-2xl md:text-3xl font-black text-white leading-tight mb-4 group-hover:text-rose-200 transition-colors drop-shadow-lg">
                    {featuredArticles[0].title}
                 </h3>
                 <p className="text-slate-200 text-sm font-medium line-clamp-3 mb-6 max-w-[90%] leading-relaxed">
                    {featuredArticles[0].excerpt}
                 </p>
                 <div className="flex items-center gap-4 text-white/80 text-xs font-bold uppercase tracking-wide">
                    <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {featuredArticles[0].date}</span>
                    <span className="w-1 h-1 bg-white/50 rounded-full"></span>
                    <span>{featuredArticles[0].views} wyświetleń</span>
                 </div>
              </div>
            </div>

            {/* Secondary Article 1 - Tall (1x2) */}
            <div className="md:col-span-1 md:row-span-2 group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="aspect-[4/3] relative overflow-hidden shrink-0">
                <div className="absolute top-3 left-3 z-10">
                  <span className={cn("text-[10px] font-black uppercase tracking-widest text-white px-2 py-1 rounded-full shadow-sm", featuredArticles[1].categoryColor)}>
                    {featuredArticles[1].category}
                  </span>
                </div>
                <img src={featuredArticles[1].image} alt={featuredArticles[1].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-slate-900 leading-tight mb-3 group-hover:text-[#C41E3A] transition-colors">
                  {featuredArticles[1].title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-4 mb-4 flex-1">
                  {featuredArticles[1].excerpt}
                </p>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <span className="text-[10px] font-bold uppercase text-slate-400">{featuredArticles[1].readTime}</span>
                  <button className="text-slate-400 hover:text-[#C41E3A]"><Bookmark className="w-4 h-4" /></button>
                </div>
              </div>
            </div>

            {/* Smaller Articles Stack (1x2 space, 2 items) */}
            <div className="md:col-span-1 md:row-span-2 flex flex-col gap-6">
               
               {/* Article 3 */}
               <div className="flex-1 bg-white rounded-3xl border border-slate-200 p-5 hover:shadow-lg transition-all group cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-slate-50 rounded-bl-full -mr-8 -mt-8 z-0 transition-transform group-hover:scale-150 duration-500"></div>
                  <div className="relative z-10">
                    <span className="text-[9px] font-black uppercase tracking-widest text-purple-600 mb-2 block">Hematoonkologia</span>
                    <h4 className="text-sm font-bold text-slate-900 leading-snug mb-3 group-hover:text-purple-700 transition-colors">
                      Hematoonkologia 2026: Przyszłość terapii CAR-T
                    </h4>
                    <div className="flex items-center justify-between mt-4">
                       <div className="flex -space-x-2">
                          <div className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white"></div>
                          <div className="w-6 h-6 rounded-full bg-slate-300 border-2 border-white"></div>
                       </div>
                       <span className="text-[10px] font-bold text-slate-400">23 komentarze</span>
                    </div>
                  </div>
               </div>

               {/* New Article / Ad */}
               <div className="flex-1 bg-slate-900 rounded-3xl p-5 flex flex-col justify-center items-center text-center relative overflow-hidden group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C41E3A]/20 to-transparent opacity-50"></div>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#C41E3A] to-purple-600"></div>
                  
                  <div className="relative z-10">
                     <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur-sm group-hover:scale-110 transition-transform">
                        <FileText className="w-5 h-5 text-white" />
                     </div>
                     <h4 className="text-white font-bold text-sm mb-1">Raport Specjalny</h4>
                     <p className="text-white/60 text-[10px] mb-3">Dostępny dla subskrybentów</p>
                     <button className="text-[10px] font-black uppercase tracking-widest text-[#C41E3A] bg-white px-3 py-1.5 rounded-full hover:bg-slate-100 transition-colors">
                        Pobierz PDF
                     </button>
                  </div>
               </div>

            </div>

          </div>
        </section>

        {/* 4. EXPERT SECTION - GLASSMORPHISM */}
        <section className="bg-slate-900 py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C41E3A] rounded-full blur-[120px] opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
              <div>
                <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Rada Naukowa</span>
                <h2 className="text-3xl md:text-4xl font-black text-white">Eksperci Onkologii</h2>
              </div>
              <p className="text-slate-400 text-sm max-w-md md:text-right">
                Nasi eksperci to wybitni specjaliści, którzy codziennie weryfikują treści i dostarczają komentarzy do najnowszych badań.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all group">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-[#C41E3A] overflow-hidden relative">
                      <img src={`https://source.unsplash.com/random/100x100?doctor,${i}`} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm leading-tight">Prof. dr hab.<br/>Jan Kowalski</h4>
                      <span className="text-[#C41E3A] text-[10px] font-bold uppercase tracking-wider block mt-1">Onkolog Kliniczny</span>
                    </div>
                  </div>
                  <div className="relative pl-4 border-l-2 border-white/20 mb-6">
                    <p className="text-slate-300 text-xs italic leading-relaxed">
                      "Immunoterapia to nie przyszłość, to teraźniejszość onkologii. Musimy nauczyć się zarządzać jej toksycznością."
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-white/10 hover:bg-white text-white hover:text-slate-900 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors">
                      Profil
                    </button>
                    <button className="px-3 bg-[#C41E3A] hover:bg-[#8B0000] text-white rounded-lg transition-colors">
                      <Play className="w-3 h-3 fill-current" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}