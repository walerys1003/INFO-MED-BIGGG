import { useState } from "react";
import { Play, FileText, Mic, BarChart2, Filter, ChevronDown, Download, File, User, ArrowRight, LayoutGrid, List } from "lucide-react";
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
  const [activeTopic, setActiveTopic] = useState("all");

  return (
    <section className="py-20 max-w-[1400px] mx-auto px-4 md:px-6">
      <div className="mb-10">
        <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Knowledge Base</span>
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8">Oncology Content Hub</h2>
        
        {/* Filters Toolbar */}
        <div className="bg-white p-4 border-y border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-16 z-30 shadow-sm">
          
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
             <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Format:</span>
                {['All', 'Video', 'Article', 'Podcast'].map(f => (
                   <label key={f} className="flex items-center gap-1.5 cursor-pointer">
                      <input 
                        type="radio" 
                        name="format" 
                        checked={activeFormat === f.toLowerCase()}
                        onChange={() => setActiveFormat(f.toLowerCase())}
                        className="accent-[#C41E3A]" 
                      />
                      <span className="text-xs font-bold text-slate-700">{f}</span>
                   </label>
                ))}
             </div>
          </div>

          <div className="flex items-center gap-3">
             <select className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 py-2 px-3 rounded-none focus:border-[#C41E3A] outline-none">
                <option>Temat: Wszystkie</option>
                <option>Rak Płuca</option>
                <option>Rak Piersi</option>
                <option>Ginekologia</option>
             </select>
             <select className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 py-2 px-3 rounded-none focus:border-[#C41E3A] outline-none">
                <option>Sortuj: Najnowsze</option>
                <option>Popularne</option>
                <option>A-Z</option>
             </select>
             <div className="border-l border-slate-200 pl-3 flex gap-1">
                <button className="p-1.5 hover:bg-slate-100 rounded"><LayoutGrid className="w-4 h-4 text-slate-500" /></button>
                <button className="p-1.5 hover:bg-slate-100 rounded"><List className="w-4 h-4 text-slate-400" /></button>
             </div>
          </div>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[minmax(300px,auto)]">
        
        {/* Featured Item - Spans 2 cols, 2 rows */}
        <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden bg-slate-900 border border-slate-200 shadow-lg cursor-pointer">
           <img src={contentItems[0].image} className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
           
           <div className="absolute top-6 left-6 z-10">
              <span className="bg-[#C41E3A] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 shadow-md">
                 Featured
              </span>
           </div>

           <div className="absolute bottom-0 left-0 p-8 w-full z-10">
              <div className="flex items-center gap-2 mb-3 text-white/80 text-[10px] font-black uppercase tracking-widest">
                 <span className="flex items-center gap-1"><Play className="w-3 h-3 fill-white" /> Video</span>
                 <span>•</span>
                 <span>{contentItems[0].tag}</span>
              </div>
              <h3 className="text-3xl font-serif font-bold text-white mb-3 leading-tight group-hover:text-[#C41E3A] transition-colors">
                 {contentItems[0].title}
              </h3>
              <p className="text-slate-300 text-sm mb-6 max-w-md line-clamp-2">
                 {contentItems[0].excerpt}
              </p>
              <div className="flex items-center gap-4 text-xs font-bold text-white">
                 <img src="https://source.unsplash.com/random/100x100?doctor" className="w-8 h-8 rounded-full border border-white/30" />
                 <span>{contentItems[0].author}</span>
                 <span className="ml-auto bg-white/20 backdrop-blur px-2 py-1 rounded text-[10px]">CME: {contentItems[0].cme} pkt</span>
              </div>
           </div>
        </div>

        {/* Standard Cards */}
        {contentItems.slice(1).map((item, idx) => (
           <div key={item.id} className="md:col-span-1 md:row-span-1 bg-white border border-slate-200 hover:shadow-lg transition-all group flex flex-col h-full">
              <div className="h-40 overflow-hidden relative bg-slate-100 shrink-0">
                 <img src={item.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur text-slate-900 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 shadow-sm">
                       {item.type}
                    </span>
                 </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                 <div className="mb-2">
                    <span className="text-[9px] font-bold text-[#C41E3A] uppercase tracking-wide">{item.tag}</span>
                 </div>
                 <h4 className="font-serif font-bold text-lg leading-tight text-slate-900 mb-2 group-hover:text-[#C41E3A] transition-colors line-clamp-3">
                    {item.title}
                 </h4>
                 <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400">
                    <span>{item.author}</span>
                    <span>{item.views} views</span>
                 </div>
              </div>
           </div>
        ))}
        
        {/* Placeholder for "Load More" */}
        <div className="md:col-span-1 md:row-span-1 bg-slate-50 border border-slate-200 border-dashed flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:bg-slate-100 transition-colors group">
           <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center mb-3 group-hover:bg-[#C41E3A] transition-colors">
              <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white" />
           </div>
           <span className="text-xs font-black uppercase tracking-widest text-slate-500 group-hover:text-slate-900">Załaduj więcej</span>
        </div>

      </div>

      {/* Guidelines Strip */}
      <div className="mt-16 bg-[#0F172A] p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 border-t-4 border-[#C41E3A]">
         <div className="shrink-0 text-center md:text-left">
            <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-[10px] mb-1 block">Standardy 2026</span>
            <h3 className="text-2xl font-black text-white">Wytyczne & PDF</h3>
         </div>
         <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            {guidelines.map(g => (
               <div key={g.id} className="bg-white/5 border border-white/10 p-3 hover:bg-white/10 transition-colors cursor-pointer group flex items-start gap-3">
                  <File className="w-8 h-8 text-slate-500 group-hover:text-white shrink-0" />
                  <div>
                     <h4 className="text-xs font-bold text-white leading-tight mb-1">{g.title}</h4>
                     <span className="text-[10px] text-slate-400">{g.size} • Pobierz</span>
                  </div>
               </div>
            ))}
         </div>
      </div>

    </section>
  );
}