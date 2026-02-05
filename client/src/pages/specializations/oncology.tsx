import { useState, useEffect } from "react";
import { Link } from "wouter";
import { 
  Search, User, Play, TrendingUp, Menu, 
  ArrowRight, Activity, Clock, MessageSquare,
  Eye, Share2, Bookmark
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
    <div className="min-h-screen bg-[#F8F9FA] font-sans selection:bg-red-100 selection:text-red-900">
      
      {/* 1. GLASS HEADER */}
      <header className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/10",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm border-slate-200 py-2" : "bg-white/0 py-4"
      )}>
        
        {/* Top Bar (Only visible when not scrolled) */}
        <div className={cn(
          "max-w-[1440px] mx-auto px-4 md:px-8 transition-all duration-300 overflow-hidden",
          isScrolled ? "h-0 opacity-0" : "h-auto opacity-100 mb-4"
        )}>
           <div className="flex justify-between items-center text-xs font-medium text-slate-600 bg-white/50 backdrop-blur-sm rounded-full px-4 py-1.5 border border-slate-200/50">
              <div className="flex gap-4">
                 <span className="text-[#C41E3A] font-bold tracking-wider">INFO MED PROFESSIONAL</span>
                 <span className="text-slate-400">Dla Lekarzy</span>
              </div>
              <div className="flex gap-4">
                 <a href="#" className="hover:text-[#C41E3A] transition-colors">Logowanie</a>
                 <a href="#" className="hover:text-[#C41E3A] transition-colors">Newsletter</a>
              </div>
           </div>
        </div>

        {/* Main Nav */}
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-[#C41E3A] text-white px-3 py-1.5 rounded-lg font-serif font-black text-2xl tracking-tighter shadow-lg shadow-red-500/20">
                TVM
              </div>
              <div className="flex flex-col -space-y-1">
                <span className={cn("font-black text-2xl tracking-tighter font-serif transition-colors", isScrolled ? "text-slate-900" : "text-slate-900")}>24</span>
              </div>
            </Link>
            
            <nav className="hidden lg:flex items-center gap-1 bg-slate-100/50 p-1 rounded-full backdrop-blur-sm border border-slate-200/50">
              {['Wiadomości', 'Klinika', 'Konferencje', 'Leki', 'Wytyczne'].map((item, i) => (
                <a key={item} href="#" className={cn(
                  "px-4 py-2 text-xs font-bold uppercase tracking-wide transition-all rounded-full",
                  i === 0 ? "bg-white text-[#C41E3A] shadow-sm" : "text-slate-600 hover:text-[#C41E3A] hover:bg-white/50"
                )}>
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2.5 bg-slate-100 hover:bg-white text-slate-600 rounded-full transition-all shadow-sm hover:shadow-md">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2.5 bg-[#0F172A] hover:bg-[#1e293b] text-white rounded-full transition-all shadow-lg hover:shadow-xl">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-20">
        
        {/* 2. HERO GRID SECTION */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-8 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Main Feature: Live Video */}
            <div className="lg:col-span-8 group relative rounded-[24px] overflow-hidden shadow-2xl shadow-slate-200/50 cursor-pointer">
               <img src="https://source.unsplash.com/random/1200x800?conference" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80"></div>
               
               {/* Floating Badges */}
               <div className="absolute top-6 left-6 flex gap-3">
                  <span className="bg-[#C41E3A] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-red-900/20 animate-pulse">
                     <span className="w-2 h-2 bg-white rounded-full"></span> Transmisja na żywo
                  </span>
                  <span className="bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10">
                     Konferencja
                  </span>
               </div>

               {/* Center Play */}
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white/10 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                     <Play className="w-10 h-10 text-white fill-white ml-2" />
                  </div>
               </div>

               {/* Content Overlay */}
               <div className="absolute bottom-0 left-0 w-full p-8 md:p-10">
                  <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight drop-shadow-lg">
                     ASCO 2026: Przełom w terapiach celowanych
                  </h1>
                  <div className="flex items-center gap-6 text-slate-200 text-sm font-medium">
                     <span className="flex items-center gap-2"><Eye className="w-4 h-4" /> 2,341 ogląda</span>
                     <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Trwa od 45 min</span>
                  </div>
               </div>
            </div>

            {/* Sidebar: Most Read */}
            <div className="lg:col-span-4 flex flex-col gap-6">
               <div className="bg-white rounded-[24px] p-8 shadow-xl shadow-slate-200/50 border border-slate-100 h-full">
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                     <h3 className="font-serif font-bold text-xl text-slate-900">Najczęściej czytane</h3>
                     <TrendingUp className="w-5 h-5 text-[#C41E3A]" />
                  </div>
                  
                  <div className="space-y-6">
                     {mostRead.map((item, i) => (
                        <div key={item.id} className="group cursor-pointer">
                           <div className="flex items-start gap-4">
                              <span className="text-2xl font-serif font-black text-slate-200 group-hover:text-[#C41E3A] transition-colors">0{i+1}</span>
                              <div>
                                 <h4 className="font-bold text-slate-800 leading-snug mb-2 group-hover:text-[#C41E3A] transition-colors">
                                    {item.title}
                                 </h4>
                                 <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                    <Eye className="w-3 h-3" /> {item.views}
                                 </div>
                              </div>
                           </div>
                           {i < mostRead.length - 1 && <div className="h-px bg-slate-50 mt-4"></div>}
                        </div>
                     ))}
                  </div>
                  
                  <button className="w-full mt-8 py-3 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-[#C41E3A] hover:bg-slate-50 rounded-xl transition-all border border-dashed border-slate-200">
                     Zobacz ranking tygodnia
                  </button>
               </div>
            </div>

          </div>
        </section>

        {/* 3. PARTNERS & EXPERTS */}
        <OncologyPartnerZones />
        <OncologyExperts />

        {/* 4. MAIN BENTO CONTENT */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-16">
           <div className="flex items-end justify-between mb-12">
              <div>
                 <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-3 block flex items-center gap-2">
                    <Activity className="w-4 h-4" /> Latest Updates
                 </span>
                 <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">Wiadomości & Analizy</h2>
              </div>
              
              <div className="hidden md:flex gap-2">
                 {['Wszystkie', 'Klinika', 'Nauka', 'System'].map((filter, i) => (
                    <button key={filter} className={cn(
                       "px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all",
                       i === 0 ? "bg-[#0F172A] text-white shadow-lg" : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                    )}>
                       {filter}
                    </button>
                 ))}
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Featured Large Card */}
              <div className="lg:col-span-2 group cursor-pointer">
                 <div className="relative aspect-[16/9] rounded-[24px] overflow-hidden mb-6 shadow-lg">
                    <img src="https://source.unsplash.com/random/1200x800?medical,technology" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute top-4 left-4">
                       <span className="bg-white/90 backdrop-blur text-slate-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                          Technologie
                       </span>
                    </div>
                 </div>
                 <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 leading-tight mb-3 group-hover:text-[#C41E3A] transition-colors">
                    Sztuczna inteligencja wykrywa zmiany nowotworowe z 99% skutecznością: Wyniki badań Google Health
                 </h3>
                 <p className="text-slate-500 text-base leading-relaxed mb-4 line-clamp-2">
                    Nowy algorytm deep learning przewyższa radiologów w analizie mammografii. Czy to koniec tradycyjnej diagnostyki obrazowej?
                 </p>
                 <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <span>Prof. J. Smith</span>
                    <span>•</span>
                    <span>5 min czytania</span>
                 </div>
              </div>

              {/* Stacked Cards */}
              <div className="flex flex-col gap-8">
                 {[1, 2].map((i) => (
                    <div key={i} className="group cursor-pointer flex gap-4">
                       <div className="w-32 aspect-square rounded-2xl overflow-hidden shrink-0">
                          <img src={`https://source.unsplash.com/random/400x400?medical,${i}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                       </div>
                       <div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#C41E3A] mb-2 block">Klinika</span>
                          <h4 className="font-serif font-bold text-lg text-slate-900 leading-tight mb-2 group-hover:text-[#C41E3A] transition-colors">
                             Nowe terapie skojarzone w leczeniu czerniaka
                          </h4>
                          <span className="text-xs text-slate-400 font-medium">Dr Anna Nowak</span>
                       </div>
                    </div>
                 ))}
                 
                 {/* Newsletter Box */}
                 <div className="mt-auto bg-[#F0F4F8] rounded-[24px] p-6 border border-slate-200/50">
                    <h4 className="font-serif font-bold text-lg text-slate-900 mb-2">Bądź na bieżąco</h4>
                    <p className="text-xs text-slate-500 mb-4">Przegląd najważniejszych doniesień co poranek.</p>
                    <div className="flex gap-2">
                       <input type="email" placeholder="Email" className="w-full bg-white rounded-lg px-3 py-2 text-xs border border-slate-200 focus:border-[#C41E3A] outline-none" />
                       <button className="bg-[#C41E3A] text-white rounded-lg px-3 py-2 text-xs font-bold hover:bg-[#a01830] transition-colors">OK</button>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* 5. INTERACTIVE MODULES */}
        <OncologyMedicalInsights />
        <OncologyVideoHub />
        <OncologyCaseStudies />
        <OncologyInfographics />
        <OncologySubscription />

      </main>

      <Footer />
    </div>
  );
}