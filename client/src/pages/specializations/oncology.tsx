import { useState, useEffect } from "react";
import { Link } from "wouter";
import { 
  Bell, Search, User, Play, Activity, 
  TrendingUp, ArrowRight, FileText, 
  Mic, Microscope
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

// Data for Oncology Page (Hero Section)
const oncologyTrends = [
  { id: 1, title: "Immunoterapia CAR-T", growth: "+234%", color: "text-emerald-500" },
  { id: 2, title: "Terapie celowane EGFR", growth: "+89%", color: "text-emerald-500" },
  { id: 3, title: "Liquid biopsy", growth: "+67%", color: "text-emerald-500" },
  { id: 4, title: "Pembrolizumab adjuwant", growth: "+45%", color: "text-emerald-500" },
  { id: 5, title: "Rak płuca - NSCLC", growth: "+38%", color: "text-emerald-500" },
];

const partners = [
  { name: "ROCHE", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Hoffmann-La_Roche_logo.svg/2560px-Hoffmann-La_Roche_logo.svg.png" },
  { name: "MSD", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/MSD_logo.svg/2560px-MSD_logo.svg.png" },
  { name: "ASTRAZENECA", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/AstraZeneca_logo.svg/2560px-AstraZeneca_logo.svg.png" },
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

      <main className="pt-24">
        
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

        {/* 3. PARTNERS STRIP */}
        <section className="max-w-[1400px] mx-auto px-4 md:px-6 mb-20">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
             <div className="flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="md:w-64 shrink-0 border-r border-slate-100 pr-8 mr-4">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-[#C41E3A] block mb-1">Strefa Partnera</span>
                 <h3 className="text-lg font-black text-slate-900 leading-tight">Partnerzy Strategiczni Onkologii</h3>
               </div>
               <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                  {partners.map((partner, idx) => (
                    <div key={idx} className="h-12 flex items-center justify-center bg-slate-50 rounded-lg p-2 hover:bg-white hover:shadow-sm transition-all cursor-pointer border border-transparent hover:border-slate-100">
                      <img src={partner.logo} alt={partner.name} className="max-h-full max-w-full object-contain" />
                    </div>
                  ))}
                  <div className="h-12 bg-slate-50 rounded-lg flex items-center justify-center text-xs font-bold text-slate-400">
                     + Zostań Partnerem
                  </div>
               </div>
               <div className="shrink-0 pl-8 border-l border-slate-100">
                  <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-[#C41E3A] flex items-center gap-1 transition-colors">
                    Współpraca <ArrowRight className="w-3 h-3" />
                  </button>
               </div>
             </div>
          </div>
        </section>

        {/* 4. EXPERTS SECTION (NEW) */}
        <OncologyExperts />

        {/* 5. CONTENT HUB (NEW) */}
        <OncologyContentHub />

        {/* 6. INTERACTIVE CASE STUDIES (NEW) */}
        <OncologyCaseStudies />

        {/* 7. MEDICAL INSIGHTS (NEW) */}
        <OncologyMedicalInsights />

        {/* 8. VIDEO HUB (NEW) */}
        <OncologyVideoHub />

        {/* 9. INFOGRAPHICS (NEW) */}
        <OncologyInfographics />

        {/* 10. PARTNER ZONES (NEW) */}
        <OncologyPartnerZones />

        {/* 11. SUBSCRIPTION (NEW) */}
        <OncologySubscription />

      </main>

      <Footer />
    </div>
  );
}