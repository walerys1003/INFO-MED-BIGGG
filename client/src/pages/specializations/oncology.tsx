import { useState, useEffect } from "react";
import { Link } from "wouter";
import { 
  Search, User, Play, TrendingUp, Menu, 
  ArrowRight, Activity, Clock, MessageSquare,
  Eye, Share2, Bookmark, LayoutGrid, List,
  Bell, File, ChevronRight, Zap, Radio, Globe
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Footer } from "@/components/Footer";

// Components - Reusing existing but wrapping in new layout context
import { OncologyExperts } from "@/components/oncology/OncologyExperts";
import { OncologyContentHub } from "@/components/oncology/OncologyContentHub";
import { OncologyCaseStudies } from "@/components/oncology/OncologyCaseStudies";
import { OncologyMedicalInsights } from "@/components/oncology/OncologyMedicalInsights";
import { OncologyVideoHub } from "@/components/oncology/OncologyVideoHub";
import { OncologyInfographics } from "@/components/oncology/OncologyInfographics";
import { OncologyPartnerZones } from "@/components/oncology/OncologyPartnerZones";
import { OncologySubscription } from "@/components/oncology/OncologySubscription";
import { OncologyPersonalizedAds } from "@/components/oncology/OncologyPersonalizedAds";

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
    <div className="min-h-screen font-sans bg-[#FAFAFA] text-slate-900 selection:bg-rose-500 selection:text-white overflow-x-hidden">
      
      {/* 1. ULTRA-MODERN HEADER */}
      <header className={cn(
        "fixed top-0 w-full z-[100] transition-all duration-500 border-b",
        isScrolled 
          ? "bg-white/90 backdrop-blur-2xl border-slate-200/50 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.03)]" 
          : "bg-transparent border-transparent py-6"
      )}>
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          <div className="flex items-center gap-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group relative">
              <div className="absolute inset-0 bg-rose-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="bg-gradient-to-br from-[#E11D48] to-[#881337] text-white px-4 py-2 rounded-2xl font-black text-2xl tracking-tighter shadow-lg shadow-rose-500/30 relative z-10">
                TVM
              </div>
              <div className="hidden md:flex flex-col -space-y-1 relative z-10">
                 <span className="font-black text-2xl tracking-tighter text-slate-900">24</span>
                 <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-400">Medical</span>
              </div>
            </Link>

            {/* Desktop Nav Pills */}
            <nav className="hidden 2xl:flex items-center gap-2 bg-slate-100/50 p-1.5 rounded-full backdrop-blur-md border border-white/50">
              {['Pulpit', 'Wiadomości', 'Klinika', 'Konferencje', 'Leki', 'Wytyczne'].map((item, i) => (
                <a key={item} href="#" className={cn(
                  "px-6 py-2.5 text-[11px] font-bold uppercase tracking-widest transition-all rounded-full",
                  i === 0 
                    ? "bg-white text-rose-600 shadow-md transform scale-105" 
                    : "text-slate-500 hover:text-slate-900 hover:bg-white/60"
                )}>
                  {item}
                </a>
              ))}
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-xs font-bold text-slate-500 bg-white border border-slate-200 px-4 py-2 rounded-full shadow-sm">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
               Aktualizacja: 14:03
            </div>
            
            <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-slate-100 text-slate-400 hover:text-rose-600 hover:border-rose-100 hover:bg-rose-50 transition-all shadow-sm">
               <Search className="w-5 h-5" />
            </button>
            
            <button className="btn-modern py-3 px-8 text-xs flex items-center gap-2 shadow-rose-500/20">
               <User className="w-4 h-4" /> Strefa Lekarza
            </button>
          </div>
        </div>
      </header>

      <main className="pt-32 lg:pt-40 pb-20 px-6 lg:px-12 max-w-[1800px] mx-auto space-y-24">
        
        {/* 2. SUB-NAV & BREADCRUMBS */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
           <div className="flex gap-2 overflow-x-auto max-w-full pb-2 no-scrollbar mask-linear-fade">
              <a href="#" className="tag-pill active">Onkologia</a>
              {['Kardiologia', 'Neurologia', 'Diabetologia', 'Pulmonologia', 'Reumatologia'].map(cat => (
                 <a key={cat} href="#" className="tag-pill inactive">{cat}</a>
              ))}
           </div>
           <div className="hidden md:flex gap-4 text-xs font-bold text-slate-400">
              <span className="hover:text-rose-600 cursor-pointer transition-colors">Przegląd Specjalizacji Premium</span>
           </div>
        </div>

        {/* 3. HERO DASHBOARD - BENTO GRID LAYOUT */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto lg:h-[650px]">
           
           {/* Main Feature (Left - 7 cols) */}
           <div className="lg:col-span-7 h-full flex flex-col gap-8">
              <div className="relative flex-1 rounded-[40px] overflow-hidden group cursor-pointer shadow-2xl shadow-slate-200 transition-all hover:shadow-rose-900/10">
                 <img src="https://source.unsplash.com/random/1600x900?conference,medical" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90"></div>
                 
                 {/* Floating Badges */}
                 <div className="absolute top-8 left-8 flex gap-3">
                    <span className="bg-rose-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-rose-600/30 animate-pulse">
                       <span className="w-2 h-2 bg-white rounded-full"></span> Na Żywo
                    </span>
                    <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
                       Kardiologia
                    </span>
                 </div>

                 {/* Content */}
                 <div className="absolute bottom-0 left-0 w-full p-10 md:p-12">
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-[1.1] tracking-tight drop-shadow-xl">
                       Konferencja w Łodzi: <br/>
                       <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-white">Biomechanika Przyszłości</span>
                    </h1>
                    <p className="text-slate-300 text-sm md:text-base max-w-2xl line-clamp-2 leading-relaxed mb-8">
                       Łódzcy lekarze jako pierwsi w kraju pokazali publicznie przebieg operacji na otwartym sercu metodą ablacji. Przełom w kardiologii inwazyjnej.
                    </p>
                    <div className="flex items-center gap-4">
                       <button className="bg-white text-slate-900 hover:bg-rose-50 px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg hover:shadow-white/20">
                          <Play className="w-4 h-4 fill-slate-900" /> Oglądaj Transmisję
                       </button>
                       <span className="text-white/60 text-xs font-mono px-4">|</span>
                       <span className="text-white/80 text-xs font-bold flex items-center gap-2">
                          <Activity className="w-4 h-4 text-emerald-400" /> 2,492 ogląda teraz
                       </span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Side Column (Right - 5 cols) - Vertical Stack */}
           <div className="lg:col-span-5 h-full flex flex-col gap-6">
              
              {/* Top Card */}
              <div className="flex-1 card-premium p-8 flex flex-col justify-center relative group">
                 <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Globe className="w-24 h-24 text-rose-600" />
                 </div>
                 <span className="text-rose-600 font-black text-[10px] uppercase tracking-widest mb-3">Breaking News</span>
                 <h3 className="text-2xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-rose-600 transition-colors">
                    Otwarcie poradni genetycznej NZOZ Genomed w Lublinie
                 </h3>
                 <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                    Mając na uwadze, że nowy model działalności organizacyjnej wyznaczy ramy merytoryczne kolejnych kroków w rozwoju diagnostyki.
                 </p>
                 <div className="flex items-center justify-between mt-auto">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Wczoraj, 16:30</span>
                    <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-rose-600 hover:text-white hover:border-transparent transition-all">
                       <ArrowRight className="w-4 h-4" />
                    </button>
                 </div>
              </div>

              {/* Bottom Split */}
              <div className="h-[280px] grid grid-cols-2 gap-6">
                 <div className="card-premium p-6 flex flex-col bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none">
                    <div className="mb-auto">
                       <span className="bg-white/10 px-2 py-1 rounded text-[9px] font-bold uppercase tracking-widest text-emerald-400">Terapia</span>
                    </div>
                    <h4 className="font-bold text-lg leading-tight mb-2">Nowy sprzęt szpitala wojewódzkiego</h4>
                    <p className="text-slate-400 text-xs line-clamp-2 mb-4">Inwestycja 20mln PLN w robotykę.</p>
                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                       <div className="w-3/4 h-full bg-emerald-500"></div>
                    </div>
                 </div>

                 <div className="card-premium p-0 overflow-hidden relative group">
                    <img src="https://source.unsplash.com/random/400x400?dna" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent p-6 flex flex-col justify-end">
                       <span className="text-rose-400 text-[10px] font-bold uppercase mb-1">Badania</span>
                       <h4 className="text-white font-bold leading-tight">Robot z DNA niszczący komórki</h4>
                    </div>
                 </div>
              </div>

           </div>
        </section>

        {/* 4. EXPERT OPINIONS - HORIZONTAL STRIP */}
        <section>
           <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Opinie Ekspertów</h2>
              <button className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-rose-600 flex items-center gap-2 transition-colors">
                 Zobacz wszystkich <ArrowRight className="w-4 h-4" />
              </button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                 { name: "prof. William Robles", role: "Filozof Medycyny", quote: "Etyka w medycynie przyszłości: Gdzie stawiamy granicę?", img: "https://source.unsplash.com/random/100x100?man,doctor" },
                 { name: "dr hab. Jerzy Nowak", role: "Kardiolog", quote: "System ukazuje nam efekt myślenia danego.", img: "https://source.unsplash.com/random/100x100?doctor,male" },
                 { name: "prof. Anna Wiśniewska", role: "Onkolog", quote: "Przyszłość terapii celowanych w Polsce.", img: "https://source.unsplash.com/random/100x100?woman,doctor" }
              ].map((expert, i) => (
                 <div key={i} className="card-premium p-6 flex items-start gap-6 hover:border-rose-200 group">
                    <div className="shrink-0 relative">
                       <img src={expert.img} className="w-16 h-16 rounded-full object-cover shadow-md group-hover:scale-105 transition-transform" />
                       <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
                          <div className="w-2.5 h-2.5 bg-rose-500 rounded-full"></div>
                       </div>
                    </div>
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-sm font-bold text-slate-900">{expert.name}</h4>
                          <span className="text-[9px] font-bold text-slate-400 uppercase bg-slate-100 px-2 py-0.5 rounded">{expert.role}</span>
                       </div>
                       <p className="text-base font-serif italic text-slate-600 mb-4 leading-relaxed">"{expert.quote}"</p>
                       <button className="text-[10px] font-black uppercase tracking-widest text-rose-600 flex items-center gap-1 hover:gap-2 transition-all">
                          Pełna analiza <ArrowRight className="w-3 h-3" />
                       </button>
                    </div>
                 </div>
              ))}
           </div>
        </section>

        {/* 5. MULTIMEDIA SECTION - LIGHT & CLEAN */}
        <section className="bg-white rounded-[40px] p-8 lg:p-16 shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Multimedia</h2>
              <div className="flex bg-slate-100 p-1 rounded-full">
                 {['Wideo', 'Audio', 'Infografiki', 'Wytyczne'].map((tab, i) => (
                    <button key={tab} className={cn(
                       "px-6 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all",
                       i === 0 ? "bg-white text-rose-600 shadow-sm" : "text-slate-500 hover:text-slate-900"
                    )}>
                       {tab}
                    </button>
                 ))}
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Featured Video */}
              <div className="relative aspect-video rounded-[32px] overflow-hidden group cursor-pointer shadow-xl">
                 <img src="https://source.unsplash.com/random/800x600?surgery" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 transition-transform">
                       <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </div>
                 </div>
                 <div className="absolute bottom-6 right-6 bg-black/80 text-white text-xs font-bold px-3 py-1 rounded-lg">12:34</div>
              </div>

              {/* List */}
              <div className="flex flex-col justify-between">
                 {[
                    { title: "Depresja 2026 - nowe horyzonty diagnostyki", cat: "PSYCHIATRIA", time: "12:34" },
                    { title: "Ablacja FA - transmisja na żywo z sali", cat: "KARDIOLOGIA", time: "45:00" },
                    { title: "Nowoczesne techniki obrazowania serca 3D", cat: "KARDIOLOGIA", time: "21:15" }
                 ].map((item, i) => (
                    <div key={i} className="flex gap-6 items-start group cursor-pointer p-4 hover:bg-slate-50 rounded-2xl transition-colors">
                       <div className="w-32 aspect-video bg-slate-200 rounded-xl overflow-hidden shrink-0 relative">
                          <img src={`https://source.unsplash.com/random/200x150?medical,${i}`} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                             <Play className="w-6 h-6 text-white fill-white" />
                          </div>
                       </div>
                       <div className="flex-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block flex items-center gap-2">
                             <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span> {item.cat}
                          </span>
                          <h4 className="font-bold text-slate-900 leading-tight mb-2 group-hover:text-rose-600 transition-colors">
                             {item.title}
                          </h4>
                          <div className="flex items-center justify-between mt-2">
                             <button className="bg-slate-900 text-white text-[9px] font-bold uppercase px-3 py-1 rounded hover:bg-rose-600 transition-colors">
                                Oglądaj
                             </button>
                             <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Dostęp bezpłatny</span>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        {/* 6. PARTNERS & ADS */}
        <OncologyPartnerZones />
        <OncologyPersonalizedAds />

        {/* 7. FULL MODULES */}
        <OncologyMedicalInsights />
        <OncologyInfographics />
        <OncologySubscription />

      </main>

      <Footer />
    </div>
  );
}