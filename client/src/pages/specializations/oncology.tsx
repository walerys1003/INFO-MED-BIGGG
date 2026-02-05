import { useState, useEffect } from "react";
import { Link } from "wouter";
import { 
  Search, User, Play, TrendingUp, Menu, 
  ArrowRight, Activity, Clock, MessageSquare,
  Eye, Share2, Bookmark, LayoutGrid, List,
  Bell, File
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
const trending = [
  { id: 1, title: "Immunoterapia CAR-T", growth: "+234%" },
  { id: 2, title: "Inhibitory KRAS", growth: "+156%" },
  { id: 3, title: "AI w radiologii", growth: "+89%" },
  { id: 4, title: "Biopsja płynna", growth: "+67%" },
  { id: 5, title: "ADC nowej generacji", growth: "+45%" },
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
          ? "bg-white/95 backdrop-blur-xl border-slate-200/50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] py-2" 
          : "bg-white/80 backdrop-blur-md border-transparent py-4"
      )}>
        
        {/* Main Nav */}
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="bg-gradient-to-br from-[#C41E3A] to-[#8B0000] text-white px-3 py-1.5 rounded-lg font-bold text-xl tracking-tighter shadow-lg shadow-red-500/20 group-hover:scale-105 transition-transform">
                TVM
              </div>
              <div className="hidden md:flex flex-col -space-y-1">
                 <span className="font-bold text-xl tracking-tighter text-slate-900">24</span>
              </div>
            </Link>

            <span className="bg-[#C41E3A] text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full hidden md:block">
               Onkologia
            </span>
            
            <nav className="hidden xl:flex items-center gap-6 ml-6">
              {['Aktualności', 'Eksperci', 'Video', 'Podcast', 'Case Study', 'Raporty'].map((item) => (
                <a key={item} href="#" className="text-sm font-bold text-slate-600 hover:text-[#C41E3A] transition-colors uppercase tracking-tight">
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 text-slate-600 rounded-full transition-all">
               <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-slate-100 text-slate-600 rounded-full transition-all">
               <User className="w-5 h-5" />
            </button>
            <button className="bg-[#C41E3A] hover:bg-[#a01830] text-white px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors shadow-lg">
               Subskrybuj
            </button>
          </div>
        </div>

        {/* Second Nav Bar (Categories) - Scrollable on mobile */}
        <div className="max-w-[1400px] mx-auto px-6 mt-4 border-t border-slate-100 pt-2 pb-1 overflow-x-auto no-scrollbar">
           <div className="flex gap-8 whitespace-nowrap">
              {['Rak Płuca', 'Rak Piersi', 'Immunoterapia', 'Hematoonkologia', 'Czerniak', 'Urologia', 'Ginekologia', 'System', 'Konferencje'].map(cat => (
                 <a key={cat} href="#" className="text-xs font-bold text-slate-500 hover:text-[#C41E3A] transition-colors">
                    {cat}
                 </a>
              ))}
           </div>
        </div>
      </header>

      <main className="pt-40 pb-20">
        
        {/* 2. HERO SECTION */}
        <section className="max-w-[1400px] mx-auto px-6 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-8">
            
            {/* Left: Video Player */}
            <div className="glass-card p-0 overflow-hidden relative group cursor-pointer h-[450px] bg-black rounded-[24px] shadow-xl">
               <img src="https://source.unsplash.com/random/1200x800?conference" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
               
               {/* Live Badge */}
               <div className="absolute top-6 left-6 flex items-center gap-3">
                  <span className="bg-[#C41E3A] text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg animate-pulse">
                     <span className="w-2 h-2 bg-white rounded-full"></span> LIVE
                  </span>
                  <span className="bg-black/50 backdrop-blur text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10">
                     <Eye className="w-3 h-3 inline mr-1" /> 2,341
                  </span>
               </div>

               {/* Play Button */}
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                     <Play className="w-8 h-8 text-white fill-white ml-1" />
                  </div>
               </div>

               {/* Content Overlay */}
               <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black via-black/50 to-transparent">
                  <h1 className="text-3xl font-bold text-white mb-2 leading-tight">
                     ASCO 2026: Sesja Plenarna - Immunoterapia
                  </h1>
                  <p className="text-slate-300 text-sm font-mono uppercase tracking-wide">
                     Trwa transmisja • Rozpoczęto 45 min temu
                  </p>
               </div>
            </div>

            {/* Right: Trending */}
            <div className="glass-card bg-white p-8 rounded-[24px] border border-slate-200 shadow-lg flex flex-col">
               <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                  <h3 className="text-lg font-bold text-slate-900 uppercase tracking-tight">Trending w Onkologii</h3>
                  <TrendingUp className="w-5 h-5 text-[#C41E3A]" />
               </div>
               
               <div className="flex-1 flex flex-col justify-between">
                  {trending.map((item, i) => (
                     <div key={item.id} className="flex items-center justify-between group cursor-pointer py-2">
                        <div className="flex items-center gap-4">
                           <span className="text-xl font-bold text-slate-300 w-6 group-hover:text-[#C41E3A] transition-colors">0{i+1}</span>
                           <h4 className="font-bold text-slate-800 text-sm group-hover:text-[#C41E3A] transition-colors">
                              {item.title}
                           </h4>
                        </div>
                        <div className="flex items-center gap-1 text-emerald-500 bg-emerald-50 px-2 py-1 rounded text-[10px] font-bold">
                           <TrendingUp className="w-3 h-3" /> {item.growth}
                        </div>
                     </div>
                  ))}
               </div>
               
               <div className="mt-8 pt-4 border-t border-slate-100 text-center">
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">
                     Ostatnia aktualizacja: 15 min temu
                  </p>
               </div>
            </div>

          </div>
        </section>

        {/* 3. PARTNERS */}
        <OncologyPartnerZones />

        {/* 4. EXPERTS & 5. Q&A */}
        <OncologyExperts />

        {/* 6. CONTENT HUB (FILTERS) & 7. CONTENT GRID */}
        <div className="max-w-[1400px] mx-auto px-6">
           <OncologyContentHub />
        </div>

        {/* 8. GUIDELINES BAR (Full Width) */}
        <section className="bg-[#0F172A] py-12 my-16">
           <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
              <div className="shrink-0 text-center md:text-left">
                 <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-[10px] mb-1 block">Standardy 2026</span>
                 <h3 className="text-2xl font-bold text-white">Wytyczne ESMO/PTOK</h3>
              </div>
              
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                 {[
                    { title: "NSCLC Guidelines", size: "2.4 MB" },
                    { title: "Rak Piersi", size: "3.1 MB" },
                    { title: "Czerniak", size: "1.5 MB" },
                    { title: "Rak Jajnika", size: "1.8 MB" }
                 ].map((g, i) => (
                    <div key={i} className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 flex items-center gap-3 cursor-pointer transition-colors group">
                       <File className="w-8 h-8 text-slate-400 group-hover:text-white transition-colors" />
                       <div>
                          <h4 className="text-xs font-bold text-white leading-tight mb-0.5">{g.title}</h4>
                          <span className="text-[9px] text-slate-400 font-bold uppercase">PDF • {g.size}</span>
                       </div>
                    </div>
                 ))}
              </div>
              
              <button className="shrink-0 border border-white/20 hover:bg-white hover:text-slate-900 text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all">
                 Wszystkie wytyczne
              </button>
           </div>
        </section>

        {/* 9. CASE STUDIES */}
        <OncologyCaseStudies />

        {/* 10. MEDICAL INSIGHTS */}
        <OncologyMedicalInsights />

        {/* 11. SPONSORED AD */}
        <OncologyPersonalizedAds />

        {/* 12. VIDEO HUB */}
        <OncologyVideoHub />

        {/* 13. INFOGRAPHICS */}
        <OncologyInfographics />

        {/* 14. SUBSCRIPTION */}
        <OncologySubscription />

        {/* 15. FOOTER PARTNER ZONES */}
        <div className="py-16 bg-white border-t border-slate-200">
           <div className="max-w-[1400px] mx-auto px-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-8 text-center">Strefy Partnerów Onkologii</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {[
                    { name: "ROCHE", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Hoffmann-La_Roche_logo.svg/2560px-Hoffmann-La_Roche_logo.svg.png", stats: "45 materiałów" },
                    { name: "SANOFI", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Sanofi-Logo-2022.svg/2560px-Sanofi-Logo-2022.svg.png", stats: "32 video" },
                    { name: "MSD", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/MSD_logo.svg/2560px-MSD_logo.svg.png", stats: "12 webinarów" }
                 ].map((p, i) => (
                    <div key={i} className="bg-slate-50 border border-slate-200 rounded-[16px] p-6 text-center hover:shadow-lg transition-all cursor-pointer group">
                       <img src={p.logo} className="h-8 mx-auto mb-4 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all object-contain" />
                       <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">{p.stats}</span>
                       <button className="text-[10px] font-bold uppercase text-[#C41E3A] border border-[#C41E3A] px-4 py-2 rounded-lg hover:bg-[#C41E3A] hover:text-white transition-colors">
                          Wejdź do strefy
                       </button>
                    </div>
                 ))}
              </div>
           </div>
        </div>

      </main>

      {/* 16. FOOTER */}
      <Footer />
    </div>
  );
}