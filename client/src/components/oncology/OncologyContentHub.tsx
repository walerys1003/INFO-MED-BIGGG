import { useState } from "react";
import { Play, FileText, Mic, BarChart2, Filter, ChevronDown, Download, File, User, ArrowRight, LayoutGrid, List } from "lucide-react";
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
    tag: "Rak Piersi"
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
    tag: "Hematoonkologia"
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
    tag: "Dermatologia"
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
    tag: "Ginekologia"
  }
];

export function OncologyContentHub() {
  const [activeFormat, setActiveFormat] = useState("all");

  return (
    <section className="py-24 bg-[#F8F9FA]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
           <div>
              <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-3 block">Baza Wiedzy</span>
              <h2 className="text-4xl font-serif font-bold text-slate-900">Centrum Edukacyjne</h2>
           </div>
           
           <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
              {['Wszystkie', 'Artykuły', 'Video', 'Podcasty', 'Infografiki'].map((f, i) => (
                 <button key={f} className={cn(
                    "px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wide transition-all",
                    i === 0 ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                 )}>
                    {f}
                 </button>
              ))}
           </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {contentItems.map((item, i) => (
              <div key={item.id} className={cn(
                 "group bg-white rounded-[24px] border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col",
                 i === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-1"
              )}>
                 <div className={cn("relative overflow-hidden bg-slate-100", i === 0 ? "aspect-video md:aspect-auto md:h-full md:flex-1" : "aspect-[4/3]")}>
                    <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute top-4 left-4">
                       <span className="bg-white/90 backdrop-blur text-slate-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                          {item.type}
                       </span>
                    </div>
                 </div>
                 
                 <div className={cn("p-6 flex flex-col", i === 0 ? "absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/80 to-transparent pt-20" : "")}>
                    <div className="mb-2">
                       <span className={cn("text-[10px] font-bold uppercase tracking-widest", i === 0 ? "text-[#EF4444]" : "text-[#C41E3A]")}>
                          {item.tag}
                       </span>
                    </div>
                    <h3 className={cn("font-serif font-bold leading-tight mb-2 group-hover:text-[#C41E3A] transition-colors", i === 0 ? "text-white text-3xl" : "text-slate-900 text-lg line-clamp-2")}>
                       {item.title}
                    </h3>
                    {i === 0 && <p className="text-slate-300 text-sm mb-4 line-clamp-2">{item.excerpt}</p>}
                    
                    <div className={cn("mt-auto pt-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-wide", i === 0 ? "text-white/60 border-t border-white/10" : "text-slate-400 border-t border-slate-50")}>
                       <span>{item.author}</span>
                       <span className="flex items-center gap-1"><ArrowRight className="w-3 h-3" /></span>
                    </div>
                 </div>
              </div>
           ))}
        </div>

      </div>
    </section>
  );
}