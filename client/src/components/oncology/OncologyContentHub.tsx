import { useState } from "react";
import { Play, FileText, Mic, BarChart2, Filter, ChevronDown, Download, File, User, ArrowRight, LayoutGrid, List, Clock, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

const contentItems = [
  {
    id: 1,
    type: "video",
    title: "Nowe cząsteczki w immunoterapii NSCLC",
    excerpt: "Analiza wyników badań III fazy i implikacje kliniczne dla polskiej praktyki.",
    author: "Prof. Jan Nowak",
    duration: "45:32",
    views: 2341,
    cme: 2,
    image: "https://source.unsplash.com/random/800x600?doctor,presentation",
    tag: "Rak Płuca",
    pillClass: "pill-rak-pluca",
    featured: true
  },
  {
    id: 2,
    type: "article",
    title: "Algorytm leczenia zaawansowanego raka piersi HR+",
    excerpt: "Ścieżki terapeutyczne w zależności od statusu menopauzalnego.",
    author: "Dr Anna Kowalska",
    readTime: "12 min",
    views: 1234,
    image: "https://source.unsplash.com/random/400x300?medical,chart",
    tag: "Rak Piersi",
    pillClass: "pill-rak-piersi"
  },
  {
    id: 3,
    type: "podcast",
    title: "CAR-T: Rewolucja czy ewolucja?",
    excerpt: "Dyskusja o dostępności i refundacji.",
    author: "Dr Marek Zając",
    duration: "38 min",
    views: 987,
    image: "https://source.unsplash.com/random/400x300?microphone",
    tag: "Hematoonkologia",
    pillClass: "pill-hematoonkologia"
  },
  {
    id: 4,
    type: "infographic",
    title: "Schemat leczenia czerniaka - 1. linia",
    excerpt: "Wizualizacja wytycznych PTOK 2026.",
    author: "Redakcja",
    format: "PDF/PNG",
    views: 3456,
    image: "https://source.unsplash.com/random/400x300?infographic",
    tag: "Dermatologia",
    pillClass: "pill-immunoterapia"
  },
  {
    id: 5,
    type: "article",
    title: "Inhibitory PARP w raku jajnika",
    excerpt: "Przegląd badań PAOLA-1 i PRIMA.",
    author: "Prof. Ewa Wiśniewska",
    readTime: "8 min",
    views: 876,
    image: "https://source.unsplash.com/random/400x300?microscope",
    tag: "Ginekologia",
    pillClass: "pill-immunoterapia"
  }
];

export function OncologyContentHub() {
  const [activeFormat, setActiveFormat] = useState("all");

  return (
    <section>
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
         <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Baza Wiedzy</h2>
            <p className="text-slate-500 text-sm">Najnowsze doniesienia i materiały edukacyjne</p>
         </div>
         
         <div className="flex flex-wrap gap-2 bg-white/50 p-1.5 rounded-full shadow-sm border border-slate-200/50 backdrop-blur-sm">
            {['Wszystkie', 'Artykuły', 'Video', 'Podcasty', 'Infografiki'].map((f, i) => (
               <button key={f} className={cn(
                  "px-5 py-2 rounded-full text-[12px] font-bold uppercase tracking-wide transition-all",
                  i === 0 
                    ? "bg-slate-900 text-white shadow-md" 
                    : "text-slate-600 hover:bg-white hover:shadow-sm"
               )}>
                  {f}
               </button>
            ))}
         </div>
      </div>

      {/* Bento Grid (CSS Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
         
         {/* Main Featured Item (Span 8) */}
         <div className="lg:col-span-8 glass-card p-0 overflow-hidden group cursor-pointer relative h-[400px]">
            <img src={contentItems[0].image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 image-overlay"></div>
            
            <div className="absolute bottom-0 left-0 p-8 w-full">
               <div className="flex items-center gap-3 mb-3">
                  <span className={cn("category-pill", contentItems[0].pillClass)}>
                     {contentItems[0].tag}
                  </span>
                  <span className="text-white/80 text-[11px] font-mono flex items-center gap-2 bg-black/30 px-2 py-1 rounded-md backdrop-blur-sm">
                     <Play className="w-3 h-3" /> Video
                  </span>
               </div>
               <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight group-hover:text-[#EF4444] transition-colors">
                  {contentItems[0].title}
               </h3>
               <p className="text-slate-200 text-sm mb-4 line-clamp-2 max-w-xl">
                  {contentItems[0].excerpt}
               </p>
               <div className="flex items-center gap-4 text-xs font-medium text-white/70">
                  <span className="flex items-center gap-2"><User className="w-3 h-3" /> {contentItems[0].author}</span>
                  <span className="flex items-center gap-2"><Clock className="w-3 h-3" /> {contentItems[0].duration}</span>
               </div>
            </div>
         </div>

         {/* Secondary Items (Span 4) */}
         <div className="lg:col-span-4 flex flex-col gap-6">
            {contentItems.slice(1, 3).map((item) => (
               <div key={item.id} className="glass-card p-4 flex gap-4 h-full cursor-pointer hover:bg-white/80">
                  <div className="w-24 aspect-square rounded-xl overflow-hidden shrink-0 relative">
                     <img src={item.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-col justify-center">
                     <span className="text-[10px] font-bold text-[#C41E3A] uppercase tracking-wider mb-1 block">
                        {item.tag}
                     </span>
                     <h4 className="font-bold text-[15px] text-slate-900 leading-snug mb-2 line-clamp-2 group-hover:text-[#C41E3A] transition-colors">
                        {item.title}
                     </h4>
                     <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono">
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {item.views}</span>
                        <span>{item.readTime || item.duration}</span>
                     </div>
                  </div>
               </div>
            ))}
         </div>

         {/* Bottom Row Items (Span 4 each) */}
         {contentItems.slice(3).map((item) => (
            <div key={item.id} className="lg:col-span-4 glass-card p-0 overflow-hidden group cursor-pointer flex flex-col">
               <div className="h-48 overflow-hidden relative">
                  <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute top-4 left-4">
                     <span className={cn("category-pill shadow-sm", item.pillClass)}>
                        {item.tag}
                     </span>
                  </div>
               </div>
               <div className="p-6 flex-1 flex flex-col">
                  <h4 className="font-bold text-lg text-slate-900 leading-snug mb-2 group-hover:text-[#C41E3A] transition-colors">
                     {item.title}
                  </h4>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-2">{item.excerpt}</p>
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                     <span>{item.author}</span>
                     <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform text-[#C41E3A]" />
                  </div>
               </div>
            </div>
         ))}

         {/* Load More Button */}
         <div className="lg:col-span-4 glass-card p-6 flex flex-col items-center justify-center text-center cursor-pointer group hover:bg-slate-50 border-dashed border-slate-300">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3 group-hover:bg-[#C41E3A] group-hover:text-white transition-all">
               <ArrowRight className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-900">
               Załaduj więcej
            </span>
         </div>

      </div>
    </section>
  );
}