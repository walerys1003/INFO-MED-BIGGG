import { useState, useEffect } from "react";
import { Link } from "wouter";
import { 
  Search, User, Play, TrendingUp, Menu, 
  ArrowRight, Activity, Clock, MessageSquare,
  Eye, Share2, Bookmark, LayoutGrid, List,
  Bell, File, ChevronRight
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
    <div className="min-h-screen font-sans selection:bg-brand-light selection:text-white">
      
      {/* 1. STICKY GLASS HEADER - PREMIUM */}
      <header className={cn(
        "fixed top-0 w-full z-[100] transition-all duration-500 border-b",
        isScrolled 
          ? "bg-white/80 backdrop-blur-xl border-white/20 shadow-sm py-3" 
          : "bg-transparent border-transparent py-6"
      )}>
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          <div className="flex items-center gap-16">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="bg-gradient-to-br from-brand-primary to-brand-dark text-white px-4 py-2 rounded-xl font-bold text-2xl tracking-tighter shadow-glow group-hover:scale-105 transition-transform duration-300">
                TVM
              </div>
              <div className="hidden md:flex flex-col -space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-2 group-hover:translate-x-0">
                 <span className="font-bold text-xl tracking-tighter text-slate-900">24</span>
              </div>
            </Link>

            <nav className="hidden xl:flex items-center gap-1 bg-white/50 p-1.5 rounded-full backdrop-blur-md border border-white/40 shadow-sm">
              {['Aktualności', 'Eksperci', 'Video', 'Podcast', 'Case Study', 'Raporty'].map((item, i) => (
                <a key={item} href="#" className={cn(
                  "px-5 py-2.5 text-xs font-bold uppercase tracking-wide transition-all rounded-full",
                  i === 0 
                    ? "bg-slate-900 text-white shadow-md" 
                    : "text-slate-500 hover:text-slate-900 hover:bg-white/80"
                )}>
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-100 text-slate-500 hover:text-brand-primary hover:border-brand-primary/30 hover:bg-rose-50 transition-all shadow-sm">
               <Search className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-100 text-slate-500 hover:text-brand-primary hover:border-brand-primary/30 hover:bg-rose-50 transition-all shadow-sm relative">
               <Bell className="w-4 h-4" />
               <span className="absolute top-2 right-2.5 w-2 h-2 bg-brand-light rounded-full border-2 border-white"></span>
            </button>
            <button className="btn-primary py-2.5 px-6 text-xs flex items-center gap-2">
               Subskrybuj <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-20">
        
        {/* 2. HERO SECTION - IMMERSIVE */}
        <section className="max-w-[1600px] mx-auto px-6 lg:px-12 mb-20">
          
          {/* Section Header */}
          <div className="flex items-end justify-between mb-8 opacity-0 animate-fadeIn [animation-delay:200ms] [animation-fill-mode:forwards]">
             <div>
                <span className="text-brand-primary font-black uppercase tracking-[0.2em] text-xs mb-2 block flex items-center gap-2">
                   <span className="w-8 h-[2px] bg-brand-primary"></span>
                   Oncology Portal
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[0.9]">
                   Przyszłość <br/>
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-600">Medycyny Precyzyjnej</span>
                </h1>
             </div>
             
             {/* Scrolling Categories Pill */}
             <div className="hidden md:flex gap-3 overflow-x-auto pb-2 max-w-xl no-scrollbar mask-linear-fade">
                {['Rak Płuca', 'Rak Piersi', 'Immunoterapia', 'Hematoonkologia', 'Czerniak', 'Urologia', 'Ginekologia'].map(cat => (
                   <a key={cat} href="#" className="pill-premium whitespace-nowrap">
                      {cat}
                   </a>
                ))}
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left: Immersive Video Player */}
            <div className="lg:col-span-8 relative group cursor-pointer h-[500px] rounded-[32px] overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-glow z-10">
               <img src="https://source.unsplash.com/random/1600x900?conference" className="w-full h-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105" />
               <div className="absolute inset-0 overlay-gradient-dark"></div>
               
               {/* Floating Glass Badges */}
               <div className="absolute top-8 left-8 flex items-center gap-3">
                  <span className="bg-brand-primary/90 backdrop-blur text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg animate-pulse border border-white/20">
                     <span className="w-2 h-2 bg-white rounded-full"></span> LIVE
                  </span>
                  <span className="bg-black/40 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10 flex items-center gap-2">
                     <Eye className="w-3 h-3 text-emerald-400" /> 2,341
                  </span>
               </div>

               {/* Central Play Button */}
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white/10 backdrop-blur-xl border border-white/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-[0_0_60px_rgba(255,255,255,0.2)] group-hover:bg-brand-primary/80 group-hover:border-transparent">
                     <Play className="w-10 h-10 text-white fill-white ml-1" />
                  </div>
               </div>

               {/* Bottom Content */}
               <div className="absolute bottom-0 left-0 w-full p-10 md:p-12">
                  <span className="inline-block px-3 py-1 rounded bg-white/20 text-white text-[10px] font-bold uppercase tracking-widest mb-4 backdrop-blur-sm border border-white/10">Sesja Plenarna</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight tracking-tight drop-shadow-md">
                     ASCO 2026: Przełom w immunoterapii
                  </h2>
                  <div className="flex items-center gap-6 text-slate-300 text-xs font-mono uppercase tracking-widest">
                     <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Rozpoczęto 45 min temu</span>
                     <span className="w-1 h-1 rounded-full bg-slate-500"></span>
                     <span>Prof. A. Kowalska</span>
                  </div>
               </div>
            </div>

            {/* Right: Trending Vertical List */}
            <div className="lg:col-span-4 flex flex-col gap-6 h-full">
               <div className="glass-card bg-white/60 p-8 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200/50">
                     <h3 className="text-lg font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-brand-primary" /> Trending
                     </h3>
                     <span className="text-[10px] font-bold text-slate-400 uppercase">Top 5</span>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between gap-2">
                     {trending.map((item, i) => (
                        <div key={item.id} className="flex items-center justify-between group cursor-pointer p-3 hover:bg-white rounded-2xl transition-all duration-300 border border-transparent hover:border-slate-100 hover:shadow-sm">
                           <div className="flex items-center gap-4">
                              <span className="text-2xl font-black text-slate-200 w-8 group-hover:text-brand-primary transition-colors duration-300 font-display italic">0{i+1}</span>
                              <h4 className="font-bold text-slate-700 text-sm group-hover:text-slate-900 transition-colors">
                                 {item.title}
                              </h4>
                           </div>
                           <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg text-[10px] font-bold border border-emerald-100">
                              <TrendingUp className="w-3 h-3" /> {item.growth}
                           </div>
                        </div>
                     ))}
                  </div>
                  
                  <button className="w-full mt-6 py-3 border border-dashed border-slate-300 text-slate-500 rounded-xl text-xs font-bold uppercase tracking-widest hover:border-brand-primary hover:text-brand-primary transition-all">
                     Zobacz pełny raport
                  </button>
               </div>
            </div>

          </div>
        </section>

        {/* 3. PARTNERS */}
        <OncologyPartnerZones />

        {/* 4. EXPERTS */}
        <div className="relative">
           {/* Decorative Background Blob */}
           <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-light/5 rounded-full blur-[120px] -translate-y-1/2 -z-10"></div>
           <OncologyExperts />
        </div>

        {/* 6. CONTENT HUB */}
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12">
           <OncologyContentHub />
        </div>

        {/* 8. GUIDELINES BAR - PREMIUM DARK */}
        <section className="bg-tech-slate py-16 my-20 relative overflow-hidden">
           {/* Abstract Lines */}
           <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px'}}></div>
           
           <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center gap-12 relative z-10">
              <div className="shrink-0 text-center md:text-left max-w-xs">
                 <span className="text-brand-light font-bold uppercase tracking-widest text-[10px] mb-2 block">Kluczowe Dokumenty</span>
                 <h3 className="text-3xl font-bold text-white mb-2 font-display">Wytyczne 2026</h3>
                 <p className="text-slate-400 text-sm leading-relaxed">Aktualne standardy postępowania ESMO i PTOK w jednym miejscu.</p>
              </div>
              
              <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                 {[
                    { title: "NSCLC Guidelines", size: "2.4 MB", color: "bg-blue-500" },
                    { title: "Rak Piersi", size: "3.1 MB", color: "bg-pink-500" },
                    { title: "Czerniak", size: "1.5 MB", color: "bg-purple-500" },
                    { title: "Rak Jajnika", size: "1.8 MB", color: "bg-orange-500" }
                 ].map((g, i) => (
                    <div key={i} className="bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-2xl p-4 flex items-center gap-4 cursor-pointer transition-all group backdrop-blur-sm">
                       <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-white shadow-lg", g.color)}>
                          <File className="w-5 h-5" />
                       </div>
                       <div>
                          <h4 className="text-sm font-bold text-white leading-tight mb-1 group-hover:text-brand-light transition-colors">{g.title}</h4>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">PDF • {g.size}</span>
                       </div>
                    </div>
                 ))}
              </div>
              
              <button className="shrink-0 btn-primary px-8 text-xs">
                 Baza Wiedzy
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

        {/* 15. FOOTER PARTNER ZONES - Refined */}
        <div className="py-20 bg-white border-t border-slate-100">
           <div className="max-w-[1400px] mx-auto px-6">
              <div className="text-center mb-12">
                 <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Partnerzy Strategiczni</h3>
                 <div className="w-12 h-1 bg-brand-primary mx-auto rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {[
                    { name: "ROCHE", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Hoffmann-La_Roche_logo.svg/2560px-Hoffmann-La_Roche_logo.svg.png", stats: "45 materiałów" },
                    { name: "SANOFI", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Sanofi-Logo-2022.svg/2560px-Sanofi-Logo-2022.svg.png", stats: "32 video" },
                    { name: "MSD", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/MSD_logo.svg/2560px-MSD_logo.svg.png", stats: "12 webinarów" }
                 ].map((p, i) => (
                    <div key={i} className="glass-card bg-slate-50/50 p-8 text-center hover:-translate-y-2 group">
                       <div className="h-10 mb-6 flex items-center justify-center">
                          <img src={p.logo} className="max-h-full max-w-[140px] grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100 transition-all duration-500" />
                       </div>
                       <div className="w-full h-px bg-slate-200 mb-6 group-hover:bg-brand-primary/20 transition-colors"></div>
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4 group-hover:text-brand-primary transition-colors">{p.stats}</span>
                       <button className="text-xs font-bold uppercase text-slate-900 border-b-2 border-transparent hover:border-brand-primary transition-all pb-1">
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