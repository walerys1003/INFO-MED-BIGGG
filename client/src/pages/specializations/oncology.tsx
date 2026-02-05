import { useState, useEffect } from "react";
import { Link } from "wouter";
import { 
  Bell, Search, User, Play, Activity, 
  TrendingUp, ArrowRight, FileText, 
  Mic, Microscope, ChevronRight, Menu, Share2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Footer } from "@/components/Footer";

// Components
import { OncologyExperts } from "@/components/oncology/OncologyExperts";
import { OncologyContentHub } from "@/components/oncology/OncologyContentHub";
import { OncologyCaseStudies } from "@/components/oncology/OncologyCaseStudies";
import { OncologyMedicalInsights } from "@/components/oncology/OncologyMedicalInsights";
import { OncologyVideoHub } from "@/components/oncology/OncologyVideoHub";
import { OncologyInfographics } from "@/components/oncology/OncologyInfographics";
import { OncologyPartnerZones } from "@/components/oncology/OncologyPartnerZones";
import { OncologySubscription } from "@/components/oncology/OncologySubscription";

// Data
const oncologyTrends = [
  { id: 1, title: "Immunoterapia CAR-T", growth: "+234%" },
  { id: 2, title: "Terapie celowane EGFR", growth: "+89%" },
  { id: 3, title: "Liquid biopsy", growth: "+67%" },
];

const featuredNews = [
  {
    id: 1,
    title: "Przełom w leczeniu raka płuca: Wyniki badania LAURA",
    excerpt: "Osimertinib w leczeniu uzupełniającym u pacjentów z nieoperacyjnym rakiem płuca w stopniu III z mutacją EGFR - pełna analiza wyników.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    category: "RAK PŁUCA",
    author: "prof. dr hab. med. A. Kowalska",
    date: "Dzisiaj, 08:30"
  },
  {
    id: 2,
    title: "Nowe standardy w immunoterapii raka endometrium",
    excerpt: "Dostarlimab w połączeniu z chemioterapią zmienia paradygmat leczenia.",
    image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&q=80&w=800",
    category: "GINEKOLOGIA",
    author: "dr n. med. P. Nowak",
    date: "Wczoraj, 14:15"
  },
  {
    id: 3,
    title: "Refundacja 2026: Lista nowych cząsteczek onkologicznych",
    excerpt: "Ministerstwo Zdrowia publikuje projekt nowej listy refundacyjnej. Kluczowe zmiany dla pacjentów.",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800",
    category: "SYSTEM OCHRONY ZDROWIA",
    author: "Redakcja",
    date: "Wczoraj, 11:00"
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
    <div className="min-h-screen bg-[#F9FAFB] font-sans selection:bg-red-100 selection:text-red-900">
      
      {/* 1. COMPACT PREMIUM HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        {/* Top Utility Bar */}
        <div className="bg-[#111827] text-white py-1.5 px-4 text-[10px] font-medium tracking-wide hidden md:block">
          <div className="max-w-[1400px] mx-auto flex justify-between items-center">
            <div className="flex gap-6">
              <span>INFO MED PROFESSIONAL</span>
              <span className="text-slate-400">Dla Lekarzy i Farmaceutów</span>
            </div>
            <div className="flex gap-4 text-slate-300">
              <span className="hover:text-white cursor-pointer">Logowanie</span>
              <span className="hover:text-white cursor-pointer">Rejestracja</span>
              <span className="hover:text-white cursor-pointer">Newsletter</span>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-[#C41E3A] text-white px-2 py-1 font-serif font-black text-2xl tracking-tighter shadow-sm">
                TVM
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-slate-900 font-black text-2xl tracking-tighter font-serif">24</span>
              </div>
            </Link>
            
            <div className="hidden lg:flex items-center h-full">
              <div className="w-px h-8 bg-slate-200 mx-4"></div>
              <span className="text-[#C41E3A] font-serif font-bold text-lg tracking-wide uppercase">Onkologia</span>
            </div>

            <nav className="hidden xl:flex items-center gap-1 ml-4">
              {['Wiadomości', 'Klinika', 'Konferencje', 'Leki', 'Wytyczne', 'Premium'].map((item) => (
                <a key={item} href="#" className="px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-600 hover:text-[#C41E3A] hover:bg-slate-50 transition-colors rounded-sm">
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full">
              <Search className="w-5 h-5" />
            </button>
            <button className="md:hidden p-2 text-slate-600">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <main className="pb-20">
        
        {/* 2. SPLIT HERO SECTION (TVM Redesign Style) */}
        <section className="bg-white border-b border-slate-200 py-8 md:py-12">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6">
            
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 bg-[#C41E3A]"></span>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C41E3A]">Temat Dnia</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              
              {/* Left: Multimedia/Live (7 cols) */}
              <div className="lg:col-span-7">
                <div className="relative aspect-video bg-slate-900 group cursor-pointer overflow-hidden shadow-lg border border-slate-200">
                  <img src="https://source.unsplash.com/random/1200x800?conference,medical" className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                  
                  {/* Live Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#C41E3A] text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest shadow-md animate-pulse">
                    <span className="w-2 h-2 bg-white rounded-full"></span> Transmisja na żywo
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </div>
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                    <h1 className="text-2xl md:text-4xl font-serif font-bold text-white leading-tight mb-2 drop-shadow-md">
                      Konferencja w Łodzi: Biomechanika Przyszłości 2026
                    </h1>
                    <p className="text-slate-200 text-sm md:text-base font-sans font-medium max-w-2xl line-clamp-2">
                      Eksperci z całego świata dyskutują o nowych technologiach w chirurgii onkologicznej. Dołącz do transmisji online.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Featured News List (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between h-full">
                <div className="space-y-6">
                  {featuredNews.map((news) => (
                    <div key={news.id} className="group cursor-pointer flex gap-4 items-start pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="w-32 aspect-[4/3] shrink-0 bg-slate-100 overflow-hidden shadow-sm relative">
                         <img src={news.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                         {news.category === "RAK PŁUCA" && <div className="absolute top-0 right-0 w-3 h-3 bg-[#C41E3A]"></div>}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-[9px] font-bold uppercase tracking-widest text-[#C41E3A]">{news.category}</span>
                          <span className="text-[9px] text-slate-400 font-medium">| {news.date}</span>
                        </div>
                        <h3 className="font-serif font-bold text-lg leading-snug text-slate-900 group-hover:text-[#C41E3A] transition-colors mb-2">
                          {news.title}
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 font-sans">
                          {news.excerpt}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Trending Strip */}
                <div className="mt-6 pt-4 border-t-2 border-slate-900">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-900 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[#C41E3A]" /> Trendy
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {oncologyTrends.map(t => (
                      <span key={t.id} className="bg-slate-100 hover:bg-[#C41E3A] hover:text-white px-2 py-1 text-[10px] font-bold uppercase transition-colors cursor-pointer text-slate-600 border border-slate-200">
                        {t.title} <span className="opacity-50 ml-1">{t.growth}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 3. EXCLUSIVE MED / EDITORIAL SECTION */}
        <section className="max-w-[1400px] mx-auto px-4 md:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Sidebar: Editorial / Experts (3 cols) */}
            <div className="lg:col-span-3 border-r border-slate-200 pr-8 hidden lg:block">
              <h3 className="font-serif font-bold text-xl text-[#C41E3A] mb-6 pb-2 border-b border-slate-200">
                Redakcja
              </h3>
              <div className="space-y-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex gap-3 items-center group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                      <img src={`https://source.unsplash.com/random/100x100?person,${i}`} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#C41E3A] transition-colors">Prof. Jan Nowak</h4>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wide">Onkolog Kliniczny</p>
                    </div>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-3 h-3 text-[#C41E3A]" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Ad / Promo Slot */}
              <div className="mt-12 bg-slate-100 p-6 text-center border border-slate-200">
                <span className="text-[9px] text-slate-400 uppercase tracking-widest block mb-2">Reklama</span>
                <h4 className="font-serif font-bold text-slate-900 mb-2">Konferencja ASCO 2026</h4>
                <p className="text-xs text-slate-500 mb-4">Zarejestruj się już teraz.</p>
                <button className="text-[10px] font-bold uppercase bg-slate-900 text-white px-4 py-2 hover:bg-[#C41E3A] transition-colors w-full">
                  Sprawdź
                </button>
              </div>
            </div>

            {/* Main Content: Exclusive Med (9 cols) */}
            <div className="lg:col-span-9">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-[#C41E3A] text-white px-2 py-0.5 text-xs font-bold uppercase tracking-widest">
                  TVM24
                </div>
                <h2 className="text-xl font-sans font-bold uppercase tracking-widest text-slate-400">Exclusive Med</h2>
                <div className="h-px bg-slate-200 flex-1 ml-4"></div>
                <Link href="#" className="text-xs font-bold text-slate-500 hover:text-[#C41E3A] uppercase tracking-wide">
                  Zobacz wszystkie
                </Link>
              </div>

              {/* Exclusive Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                {[1, 2].map((item) => (
                  <div key={item} className="group">
                    <div className="mb-4 overflow-hidden relative aspect-[16/9] shadow-sm">
                      <img src={`https://source.unsplash.com/random/800x600?surgery,${item}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[20%] group-hover:grayscale-0" />
                      <div className="absolute bottom-0 left-0 bg-[#C41E3A] text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                        Case Study
                      </div>
                    </div>
                    <h3 className="font-serif font-bold text-2xl text-slate-900 leading-tight mb-3 group-hover:text-[#C41E3A] transition-colors">
                      Nowatorska metoda resekcji guza trzustki z użyciem robota da Vinci
                    </h3>
                    <div className="flex gap-4 text-xs text-slate-500 font-medium mb-3 border-l-2 border-[#C41E3A] pl-3">
                      <span>Prof. W. Kowalczyk</span>
                      <span>•</span>
                      <span>Czytania: 8 min</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed font-sans line-clamp-3">
                      Szczegółowy opis przypadku pacjenta z zaawansowanym stadium nowotworu, u którego zastosowano eksperymentalną terapię skojarzoną przed zabiegiem operacyjnym.
                    </p>
                  </div>
                ))}
              </div>

              {/* Secondary Row - 3 Cols */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-slate-100">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="group flex flex-col h-full bg-white border border-slate-100 p-4 hover:shadow-lg transition-all hover:-translate-y-1 hover:border-slate-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#C41E3A]">Farma Med</span>
                      <Share2 className="w-3 h-3 text-slate-300 hover:text-slate-600 cursor-pointer" />
                    </div>
                    <h4 className="font-serif font-bold text-lg leading-snug text-slate-900 mb-3 group-hover:text-[#C41E3A] transition-colors">
                      Zamknięcie fabryki leków w Europie: Konsekwencje
                    </h4>
                    <div className="mt-auto pt-3 flex items-center gap-2">
                      <div className="w-1/3 h-1 bg-[#C41E3A]"></div>
                      <div className="w-full h-1 bg-slate-100"></div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* 4. MODULAR COMPONENTS INTEGRATION */}
        {/* We keep the functional components but style them to match the new clean look if possible, 
            or wrap them in sections that match the design system. */}
        
        <div className="border-t border-slate-200 bg-[#F8FAFC]">
          <OncologyPartnerZones />
        </div>

        <OncologyExperts />
        <OncologyMedicalInsights />
        <OncologyVideoHub />
        <OncologyCaseStudies />
        <OncologyContentHub />
        <OncologyInfographics />
        <OncologySubscription />

      </main>

      <Footer />
    </div>
  );
}