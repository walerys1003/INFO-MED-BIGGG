import { useState } from "react";
import { Play, FileText, Mic, BarChart2, Filter, ChevronDown, Download, File, User, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const guidelines = [
  { id: 1, title: "NSCLC Guidelines 2026", type: "PDF", size: "2.4 MB" },
  { id: 2, title: "SCLC Guidelines 2026", type: "PDF", size: "1.8 MB" },
  { id: 3, title: "Rak Piersi - Algorytmy", type: "PDF", size: "3.1 MB" },
  { id: 4, title: "Czerniak - Terapie", type: "PDF", size: "1.5 MB" },
];

const contentItems = [
  {
    id: 1,
    type: "video",
    title: "Nowe cząsteczki w immunoterapii NSCLC",
    author: "Prof. Jan Nowak",
    duration: "45:32",
    views: 2341,
    cme: 2,
    image: "https://source.unsplash.com/random/400x300?doctor,presentation",
    tag: "Rak Płuca"
  },
  {
    id: 2,
    type: "article",
    title: "Algorytm leczenia zaawansowanego raka piersi HR+",
    author: "Dr Anna Kowalska",
    readTime: "12 min",
    views: 1234,
    image: "https://source.unsplash.com/random/400x300?medical,chart",
    tag: "Rak Piersi"
  },
  {
    id: 3,
    type: "podcast",
    title: "CAR-T: Rewolucja czy ewolucja?",
    author: "Dr Marek Zając",
    duration: "38 min",
    views: 987,
    image: "https://source.unsplash.com/random/400x300?microphone",
    tag: "Hematoonkologia"
  },
  {
    id: 4,
    type: "infographic",
    title: "Schemat leczenia czerniaka - 1. linia",
    author: "Redakcja",
    format: "PDF/PNG",
    views: 3456,
    image: "https://source.unsplash.com/random/400x300?infographic",
    tag: "Dermatologia"
  },
  {
    id: 5,
    type: "article",
    title: "Inhibitory PARP w raku jajnika - przegląd badań",
    author: "Prof. Ewa Wiśniewska",
    readTime: "8 min",
    views: 876,
    image: "https://source.unsplash.com/random/400x300?microscope",
    tag: "Ginekologia"
  }
];

export function OncologyContentHub() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <section className="py-20 max-w-[1400px] mx-auto px-4 md:px-6">
      <div className="mb-12">
        <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Content Hub</span>
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8">Centrum Treści Onkologicznych</h2>
        
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mr-4 text-slate-400">
             <Filter className="w-4 h-4" />
             <span className="text-xs font-black uppercase tracking-wider">Filtry:</span>
          </div>
          
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
             {['Wszystkie', 'Artykuły', 'Video', 'Podcast', 'Infografiki'].map((filter) => (
               <button 
                 key={filter}
                 onClick={() => setActiveFilter(filter)}
                 className={cn(
                   "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide transition-all whitespace-nowrap",
                   activeFilter === filter 
                     ? "bg-slate-900 text-white shadow-md" 
                     : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                 )}
               >
                 {filter}
               </button>
             ))}
          </div>

          <div className="hidden md:flex items-center gap-2 ml-auto border-l border-slate-200 pl-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-600 transition-colors">
              Temat: Wszystkie <ChevronDown className="w-3 h-3" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-600 transition-colors">
              Sortuj: Najnowsze <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Featured Video (Span 2 cols equivalent) */}
        <div className="md:col-span-8 bg-[#1a1a1a] rounded-3xl overflow-hidden relative group min-h-[400px] flex flex-col justify-end">
           <img src={contentItems[0].image} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
           
           <div className="absolute top-6 left-6">
              <span className="bg-[#C41E3A] text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 shadow-lg">
                <Play className="w-3 h-3 fill-current" /> Featured Video
              </span>
           </div>

           <div className="relative z-10 p-8">
              <h3 className="text-3xl font-black text-white mb-2 leading-tight max-w-2xl">{contentItems[0].title}</h3>
              <p className="text-slate-300 text-sm mb-6 max-w-xl">
                Szczegółowa analiza najnowszych badań klinicznych fazy III oraz omówienie profilu bezpieczeństwa nowych cząsteczek.
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-wide text-white/80">
                 <span className="flex items-center gap-2"><User className="w-4 h-4" /> {contentItems[0].author}</span>
                 <span>⏱️ {contentItems[0].duration}</span>
                 <span className="bg-white/20 px-2 py-1 rounded backdrop-blur-sm text-white">🎓 {contentItems[0].cme} pkt CME</span>
              </div>
           </div>

           <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-white fill-current ml-1" />
           </button>
        </div>

        {/* Side Stack */}
        <div className="md:col-span-4 flex flex-col gap-6">
           {contentItems.slice(1, 3).map((item) => (
             <div key={item.id} className="flex-1 bg-white rounded-3xl p-4 border border-slate-200 hover:shadow-lg transition-all group cursor-pointer flex gap-4">
                <div className="w-24 h-24 rounded-2xl bg-slate-100 shrink-0 overflow-hidden relative">
                   <img src={item.image} className="w-full h-full object-cover" />
                   <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      {item.type === 'podcast' && <Mic className="w-6 h-6 text-white" />}
                      {item.type === 'article' && <FileText className="w-6 h-6 text-white" />}
                   </div>
                </div>
                <div className="flex flex-col justify-center">
                   <span className="text-[10px] font-black uppercase tracking-widest text-[#C41E3A] mb-1">{item.type}</span>
                   <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 mb-2 group-hover:text-[#C41E3A] transition-colors">
                      {item.title}
                   </h4>
                   <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                      <span>{item.author}</span>
                      <span>•</span>
                      <span>{item.views} wyświetleń</span>
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Bottom Row */}
        {contentItems.slice(3).map((item) => (
           <div key={item.id} className="md:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 hover:shadow-lg transition-all group cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                 <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest">
                    {item.tag}
                 </span>
                 {item.type === 'infographic' && <BarChart2 className="w-4 h-4 text-slate-400" />}
                 {item.type === 'article' && <FileText className="w-4 h-4 text-slate-400" />}
              </div>
              <h4 className="text-lg font-bold text-slate-900 leading-snug mb-3 group-hover:text-[#C41E3A] transition-colors">
                 {item.title}
              </h4>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                 <span className="text-xs font-medium text-slate-500">{item.author}</span>
                 <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    Zobacz <ArrowRight className="w-3 h-3" />
                 </span>
              </div>
           </div>
        ))}
        
        <div className="md:col-span-4 bg-[#C41E3A] rounded-3xl p-6 flex flex-col justify-center items-center text-center text-white cursor-pointer hover:bg-[#A01830] transition-colors">
           <span className="text-4xl font-black mb-2">+240</span>
           <span className="text-sm font-bold uppercase tracking-wider opacity-80 mb-4">Więcej materiałów</span>
           <button className="bg-white text-[#C41E3A] px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest">
              Załaduj więcej
           </button>
        </div>

      </div>

      {/* Guidelines Strip */}
      <div className="mt-12 bg-slate-900 rounded-2xl p-6 md:p-8 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="shrink-0 text-center md:text-left">
               <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-1 block">Baza Wiedzy</span>
               <h3 className="text-2xl font-black text-white">Wytyczne 2026</h3>
            </div>
            
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
               {guidelines.map((g) => (
                  <div key={g.id} className="bg-white/10 backdrop-blur border border-white/10 rounded-xl p-4 hover:bg-white/20 transition-all cursor-pointer group">
                     <div className="flex items-start justify-between mb-2">
                        <File className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors" />
                        <span className="text-[9px] font-bold text-slate-400 bg-black/20 px-1.5 py-0.5 rounded">{g.type}</span>
                     </div>
                     <h4 className="text-xs font-bold text-white leading-tight mb-1">{g.title}</h4>
                     <span className="text-[10px] text-slate-400">{g.size}</span>
                  </div>
               ))}
            </div>
            
            <div className="shrink-0">
               <button className="text-white hover:text-[#C41E3A] transition-colors flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                  Wszystkie <ArrowRight className="w-4 h-4" />
               </button>
            </div>
         </div>
      </div>
    </section>
  );
}