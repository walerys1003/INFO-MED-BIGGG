import { useState, useEffect } from "react";
import { Link } from "wouter";
import { 
  Search, User, Play, TrendingUp, Menu, 
  ArrowRight, Activity, Clock, MessageSquare,
  Eye, Share2, Bookmark, LayoutGrid, List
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
import { OncologyPersonalizedAds } from "@/components/oncology/OncologyPersonalizedAds";

// Data for Sidebar
const mostRead = [
  { id: 1, title: "Nowe wytyczne ESMO 2026: Rak Płuca", views: "3.4k" },
  { id: 2, title: "Refundacja immunoterapii: Lista zmian", views: "2.8k" },
  { id: 3, title: "Kryzys kadrowy w onkologii - raport", views: "2.1k" },
  { id: 4, title: "Sztuczna inteligencja w diagnostyce", views: "1.9k" },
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
    <div className="min-h-screen bg-[#FAFAFA] font-sans selection:bg-red-100 selection:text-red-900">
      
      {/* 1. STICKY GLASS HEADER */}
      <header className={cn(
        "fixed top-0 w-full z-[100] transition-all duration-300 border-b",
        isScrolled 
          ? "bg-white/95 backdrop-blur-xl border-slate-200/50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-3" 
          : "bg-white/80 backdrop-blur-md border-transparent py-5"
      )}>
        
        {/* Top Bar (Collapsed on Scroll) */}
        <div className={cn(
          "max-w-[1400px] mx-auto px-6 transition-all duration-300 overflow-hidden",
          isScrolled ? "h-0 opacity-0 mb-0" : "h-auto opacity-100 mb-4"
        )}>
           <div className="flex justify-between items-center text-[11px] font-medium text-slate-500">
              <div className="flex gap-6">
                 <span className="text-[#C41E3A] font-bold tracking-wider">INFO MED PROFESSIONAL</span>
                 <span className="text-slate-400">Portal dla lekarzy onkologów</span>
              </div>
              <div className="flex gap-6">
                 <a href="#" className="hover:text-[#C41E3A] transition-colors">Logowanie</a>
                 <a href="#" className="hover:text-[#C41E3A] transition-colors">Newsletter</a>
              </div>
           </div>
        </div>

        {/* Main Nav */}
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="bg-gradient-to-br from-[#C41E3A] to-[#8B0000] text-white px-3 py-1.5 rounded-xl font-bold text-2xl tracking-tighter shadow-lg shadow-red-500/20 group-hover:scale-105 transition-transform">
                TVM
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="font-bold text-2xl tracking-tighter text-slate-900">24</span>
              </div>
            </Link>
            
            <nav className="hidden xl:flex items-center gap-2">
              {['Wiadomości', 'Klinika', 'Konferencje', 'Leki', 'Wytyczne'].map((item, i) => (
                <a key={item} href="#" className={cn(
                  "px-4 py-2 text-[13px] font-semibold tracking-wide transition-all rounded-full",
                  i === 0 
                    ? "bg-[#C41E3A]/10 text-[#C41E3A]" 
                    : "text-slate-600 hover:text-[#C41E3A] hover:bg-slate-50"
                )}>
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-3 hover:bg-slate-100 text-slate-600 rounded-full transition-all">
              <Search className="w-5 h-5" />
            </button>
            <button className="btn-primary py-2 px-6 text-sm">
              Konto
            </button>
          </div>
        </div>
      </header>

      <main className="pt-36 pb-20">
        
        {/* 2. MAIN LAYOUT GRID (CSS Grid) */}
        <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          
          {/* LEFT COLUMN: HERO & CONTENT */}
          <div className="flex flex-col gap-16">
            
            {/* HERO VIDEO SECTION (New Card Style) */}
            <section className="glass-card p-0 overflow-hidden relative group cursor-pointer">
               <div className="relative aspect-video md:aspect-[21/9]">
                  <img src="https://source.unsplash.com/random/1200x800?conference" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                  
                  {/* Floating Live Badge */}
                  <div className="absolute top-6 left-6 flex gap-3">
                     <span className="bg-[#C41E3A] text-white px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-red-900/30 animate-pulse">
                        <span className="w-2 h-2 bg-white rounded-full"></span> Na żywo
                     </span>
                  </div>

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-20 h-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                     </div>
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-8 md:p-10">
                     <div className="flex items-center gap-3 mb-3">
                        <span className="category-pill bg-white/20 border border-white/10 backdrop-blur-md">Konferencja</span>
                        <span className="text-white/80 text-[11px] font-mono flex items-center gap-2 bg-black/30 px-2 py-1 rounded-md backdrop-blur-sm">
                           <Eye className="w-3 h-3" /> 2,341
                        </span>
                     </div>
                     <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight drop-shadow-lg tracking-tight">
                        ASCO 2026: Przełomowe doniesienia w immunoterapii raka płuca
                     </h1>
                     <p className="text-slate-300 text-sm max-w-2xl line-clamp-2">
                        Prof. Anna Kowalska komentuje na gorąco wyniki badania LAURA i ich wpływ na praktykę kliniczną w Polsce.
                     </p>
                  </div>
               </div>
            </section>

            {/* BENTO GRID CONTENT HUB */}
            <OncologyContentHub />

          </div>

          {/* RIGHT COLUMN: SIDEBAR (Sticky) */}
          <aside className="hidden lg:block space-y-8">
             
             {/* Most Read Card */}
             <div className="glass-card p-6 sticky top-32">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                   <h3 className="text-lg font-bold text-slate-900">Najczęściej czytane</h3>
                   <TrendingUp className="w-5 h-5 text-[#C41E3A]" />
                </div>
                
                <div className="space-y-6">
                   {mostRead.map((item, i) => (
                      <div key={item.id} className="group cursor-pointer">
                         <div className="flex items-start gap-4">
                            <span className="text-2xl font-mono font-bold text-slate-200 group-hover:text-[#C41E3A] transition-colors">0{i+1}</span>
                            <div>
                               <h4 className="font-semibold text-[15px] text-slate-800 leading-snug mb-2 group-hover:text-[#C41E3A] transition-colors">
                                  {item.title}
                               </h4>
                               <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                                  <Eye className="w-3 h-3" /> {item.views}
                               </div>
                            </div>
                         </div>
                      </div>
                   ))}
                </div>
                
                <button className="w-full mt-8 btn-secondary py-2 text-xs">
                   Pełny ranking
                </button>
             </div>

             {/* Ad / Promo */}
             <div className="bg-[#0F172A] rounded-[16px] p-6 text-white text-center relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C41E3A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <h4 className="font-bold text-lg mb-2 relative z-10">Webinar Premium</h4>
                <p className="text-xs text-slate-300 mb-4 relative z-10">Nowe standardy leczenia raka piersi HR+</p>
                <button className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors border border-white/10 relative z-10">
                   Zarejestruj się
                </button>
             </div>

          </aside>

        </div>

        {/* FULL WIDTH SECTIONS */}
        <div className="mt-16 space-y-16">
           <OncologyPartnerZones />
           <OncologyExperts />
           <OncologyMedicalInsights />
           <OncologyVideoHub />
           <OncologyCaseStudies />
           <OncologyInfographics />
           <OncologySubscription />
        </div>

      </main>

      <Footer />
    </div>
  );
}