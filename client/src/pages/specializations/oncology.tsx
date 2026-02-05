import { useState, useEffect } from "react";
import { Link } from "wouter";
import { 
  Bell, Search, User, Play, Activity, 
  TrendingUp, ArrowRight, FileText, 
  Mic, Microscope, ChevronRight, Menu, Share2,
  MoreHorizontal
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
import { OncologyPersonalizedAds } from "@/components/oncology/OncologyPersonalizedAds"; // New Component

// Data
const oncologyTrends = [
  { id: 1, title: "Immunoterapia CAR-T", growth: "+234%" },
  { id: 2, title: "Terapie celowane EGFR", growth: "+89%" },
  { id: 3, title: "Liquid biopsy", growth: "+67%" },
  { id: 4, title: "ADC w raku piersi", growth: "+54%" },
  { id: 5, title: "Radioterapia protonowa", growth: "+41%" },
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
        <div className="bg-[#0F172A] text-white py-1.5 px-4 text-[10px] font-medium tracking-wide hidden md:block">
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
        
        {/* SECTION 1: HERO - "ONCOLOGY COMMAND CENTER" */}
        <section className="relative bg-gradient-to-br from-[#0F172A] via-[#1e1b4b] to-[#450a0a] text-white py-16 md:py-24 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C41E3A] rounded-full blur-[150px] opacity-10 translate-x-1/3 -translate-y-1/3"></div>

          <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left: Text & Stats */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full mb-6 animate-pulse">
                  <div className="w-2 h-2 bg-[#C41E3A] rounded-full shadow-[0_0_10px_#EF4444]"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Live: Konferencja ASCO 2026</span>
                </div>
                
                <h1 className="font-serif font-bold text-5xl md:text-7xl leading-tight mb-4 tracking-tight">
                  INFO MED <span className="text-[#EF4444]">ONKOLOGIA</span>
                </h1>
                <p className="font-serif italic text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl leading-relaxed font-light">
                  Centrum wiedzy dla onkologów klinicznych. Najnowsze standardy, algorytmy i analizy w czasie rzeczywistym.
                </p>

                {/* Stats Pills */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {[
                    { label: "Artykuły", val: "2.4k" },
                    { label: "Video", val: "850+" },
                    { label: "Podcast", val: "120+" },
                    { label: "Infografiki", val: "450" },
                    { label: "Eksperci", val: "64" }
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg backdrop-blur-sm flex flex-col items-center min-w-[80px]">
                      <span className="text-lg font-black text-white">{stat.val}</span>
                      <span className="text-[9px] uppercase tracking-widest text-slate-400">{stat.label}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button className="bg-[#C41E3A] hover:bg-[#ef4444] text-white px-8 py-3 rounded-none text-sm font-bold uppercase tracking-widest transition-all shadow-lg shadow-red-900/30 flex items-center gap-2 border border-transparent">
                    Subskrybuj
                  </button>
                  <button className="bg-transparent hover:bg-white/10 text-white px-8 py-3 rounded-none text-sm font-bold uppercase tracking-widest transition-all border border-white/30">
                    Newsletter
                  </button>
                </div>
              </div>

              {/* Right: Live Widget & Trending */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                
                {/* Live Widget */}
                <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-2xl group cursor-pointer relative">
                  <div className="relative aspect-video">
                    <img src="https://source.unsplash.com/random/800x600?surgery,hospital" className="w-full h-full object-cover opacity-80" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all">
                      <div className="w-16 h-16 bg-[#C41E3A]/90 rounded-full flex items-center justify-center backdrop-blur shadow-[0_0_30px_rgba(196,30,58,0.6)] animate-pulse">
                        <Play className="w-6 h-6 text-white fill-current ml-1" />
                      </div>
                    </div>
                    <div className="absolute top-4 left-4 flex gap-2">
                       <span className="bg-[#C41E3A] text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-widest rounded shadow-sm">Live</span>
                       <span className="bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-widest rounded backdrop-blur-sm flex items-center gap-1"><User className="w-3 h-3" /> 1.2k</span>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-900 border-t border-white/10">
                    <h3 className="font-bold text-white text-lg leading-tight">Debata: Immunoterapia w 1. linii NSCLC</h3>
                    <p className="text-slate-400 text-xs mt-1">Prof. A. Kowalska, Prof. J. Nowak • Transmisja z Warszawy</p>
                  </div>
                </div>

                {/* Trending List */}
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[#C41E3A]" /> Trending Now
                    </span>
                    <MoreHorizontal className="w-4 h-4 text-slate-500" />
                  </div>
                  <div className="space-y-3">
                    {oncologyTrends.map((t, i) => (
                      <div key={t.id} className="flex items-center justify-between text-sm group cursor-pointer">
                        <span className="text-slate-300 group-hover:text-white transition-colors truncate pr-4">
                          <span className="text-slate-500 mr-2 font-mono text-xs">0{i+1}.</span>
                          {t.title}
                        </span>
                        <span className="text-[#C41E3A] font-bold text-xs bg-[#C41E3A]/10 px-1.5 py-0.5 rounded">{t.growth}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* SECTION 2: PARTNERZY STRATEGICZNI */}
        <OncologyPartnerZones />

        {/* SECTION 3: EKSPERCI ONKOLOGII */}
        <OncologyExperts />

        {/* SECTION 4: CONTENT HUB */}
        <OncologyContentHub />

        {/* SECTION 5: INTERAKTYWNE CASE STUDY */}
        <OncologyCaseStudies />

        {/* SECTION 6: MEDICAL INSIGHTS */}
        <OncologyMedicalInsights />

        {/* SECTION 7: PERSONALIZED ADS */}
        <OncologyPersonalizedAds />

        {/* SECTION 8: VIDEO HUB */}
        <OncologyVideoHub />

        {/* SECTION 9: INFOGRAFIKI */}
        <OncologyInfographics />

        {/* SECTION 10: SUBSKRYPCJA */}
        <OncologySubscription />

      </main>

      <Footer />
    </div>
  );
}