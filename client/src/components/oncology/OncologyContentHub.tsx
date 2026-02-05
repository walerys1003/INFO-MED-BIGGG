import { useState } from "react";
import { Play, FileText, Mic, BarChart2, ChevronDown, Eye, User, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const contentItems = [
  {
    id: 1,
    type: "video",
    title: "Nowe cząsteczki w immunoterapii NSCLC: Analiza wyników badań III fazy",
    excerpt: "Prof. Jan Nowak omawia implikacje kliniczne dla polskiej praktyki.",
    author: "Prof. Jan Nowak",
    duration: "45:32",
    views: 2341,
    cme: 2,
    image: "https://source.unsplash.com/random/800x600?doctor,presentation",
    tag: "Rak Płuca",
    icon: Play
  },
  {
    id: 2,
    type: "article",
    title: "Algorytm leczenia zaawansowanego raka piersi HR+",
    excerpt: "Ścieżki terapeutyczne w zależności od statusu menopauzalnego.",
    author: "Dr Anna Kowalska",
    views: 1234,
    date: "2 godz. temu",
    image: "https://source.unsplash.com/random/400x300?medical,chart",
    tag: "Rak Piersi",
    icon: FileText
  },
  {
    id: 3,
    type: "podcast",
    title: "CAR-T: Rewolucja czy ewolucja?",
    excerpt: "Dyskusja o dostępności i refundacji w Polsce.",
    author: "Dr Marek Zając",
    views: 987,
    duration: "38 min",
    image: "https://source.unsplash.com/random/400x300?microphone",
    tag: "Hematoonkologia",
    icon: Mic
  },
  {
    id: 4,
    type: "infographic",
    title: "Schemat leczenia czerniaka - 1. linia",
    author: "Redakcja",
    views: 3456,
    date: "Wczoraj",
    image: "https://source.unsplash.com/random/400x300?infographic",
    tag: "Dermatologia",
    icon: BarChart2
  },
  {
    id: 5,
    type: "article",
    title: "Inhibitory PARP w raku jajnika",
    author: "Prof. Ewa Wiśniewska",
    views: 876,
    date: "Wczoraj",
    image: "https://source.unsplash.com/random/400x300?microscope",
    tag: "Ginekologia",
    icon: FileText
  }
];

export function OncologyContentHub() {
  const [activeFormat, setActiveFormat] = useState("all");

  return (
    <section className="py-16">
      <div className="flex flex-col md:flex-row items-end justify-between mb-8 gap-6">
         <div>
            <h2 className="text-3xl font-bold text-slate-900 uppercase tracking-tight mb-2">Centrum Treści Onkologicznych</h2>
         </div>
         
         {/* Filters Bar */}
         <div className="flex flex-wrap items-center gap-4">
            <div className="flex bg-slate-100 p-1 rounded-full">
               {[
                  { id: 'all', label: 'Wszystkie', icon: null },
                  { id: 'article', label: 'Artykuły', icon: FileText },
                  { id: 'video', label: 'Video', icon: Play },
                  { id: 'audio', label: 'Audio', icon: Mic },
                  { id: 'infographic', label: 'Infografiki', icon: BarChart2 }
               ].map((f) => (
                  <button 
                     key={f.id} 
                     onClick={() => setActiveFormat(f.id)}
                     className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wide transition-all",
                        activeFormat === f.id ? "bg-[#C41E3A] text-white shadow-md" : "text-slate-500 hover:text-slate-900"
                     )}
                  >
                     {f.icon && <f.icon className="w-3 h-3" />}
                     {f.label}
                  </button>
               ))}
            </div>

            <div className="flex gap-2">
               <select className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#C41E3A]">
                  <option>Temat: Wszystkie</option>
                  <option>Rak Płuca</option>
                  <option>Rak Piersi</option>
               </select>
               <select className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#C41E3A]">
                  <option>Sortuj: Najnowsze</option>
                  <option>Popularne</option>
                  <option>CME</option>
               </select>
            </div>
         </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
         
         {/* Large Featured Card (2 cols) */}
         <div className="md:col-span-2 group cursor-pointer relative rounded-[16px] overflow-hidden shadow-sm hover:shadow-xl transition-all h-full bg-slate-900">
            <img src={contentItems[0].image} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
            
            <div className="absolute top-4 left-4">
               <span className="bg-[#C41E3A] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                  <Play className="w-3 h-3 fill-white" /> Featured Video
               </span>
            </div>
            
            {contentItems[0].cme && (
               <div className="absolute top-4 right-4 bg-white/10 backdrop-blur border border-white/20 text-white px-2 py-1 rounded text-[10px] font-bold uppercase">
                  {contentItems[0].cme} pkt CME
               </div>
            )}

            <div className="absolute bottom-0 left-0 p-8 w-full">
               <span className="text-[#EF4444] font-bold text-[10px] uppercase tracking-widest mb-2 block">{contentItems[0].tag}</span>
               <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight group-hover:text-[#EF4444] transition-colors">
                  {contentItems[0].title}
               </h3>
               <div className="flex items-center gap-4 text-xs text-white/80 font-medium">
                   <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200"></div>
                      {contentItems[0].author}
                   </div>
                   <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {contentItems[0].duration}</span>
                   <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {contentItems[0].views}</span>
               </div>
            </div>
         </div>

         {/* Medium Cards */}
         {contentItems.slice(1, 3).map((item) => (
            <div key={item.id} className="bg-white rounded-[16px] border border-slate-200 overflow-hidden hover:shadow-lg transition-all group cursor-pointer flex flex-col">
               <div className="aspect-video relative overflow-hidden bg-slate-100">
                  <img src={item.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[9px] font-bold uppercase tracking-widest text-slate-800 shadow-sm">
                     {item.tag}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur p-1.5 rounded-full text-white">
                     <item.icon className="w-3 h-3" />
                  </div>
               </div>
               <div className="p-5 flex-1 flex flex-col">
                  <h4 className="font-bold text-[16px] text-slate-900 leading-snug mb-2 group-hover:text-[#C41E3A] transition-colors line-clamp-2">
                     {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 mb-4">{item.excerpt}</p>
                  <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                     <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {item.views}</span>
                     <span>{item.date || item.duration}</span>
                  </div>
               </div>
            </div>
         ))}

         {/* Small Cards */}
         <div className="md:col-span-2 lg:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-4">
             {contentItems.slice(3).map((item) => (
                <div key={item.id} className="bg-white rounded-[12px] border border-slate-200 p-3 hover:shadow-md transition-all flex items-center gap-4 cursor-pointer group">
                   <div className="w-20 aspect-video rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      <img src={item.image} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                   </div>
                   <div className="min-w-0">
                      <span className="text-[9px] font-bold text-[#C41E3A] uppercase tracking-wider mb-0.5 block">{item.tag}</span>
                      <h4 className="font-bold text-sm text-slate-900 leading-tight truncate group-hover:text-[#C41E3A] transition-colors">
                         {item.title}
                      </h4>
                      <div className="flex items-center gap-3 text-[9px] text-slate-400 font-bold mt-1 uppercase">
                         <span>{item.date}</span>
                         <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {item.views}</span>
                      </div>
                   </div>
                </div>
             ))}
         </div>

      </div>

      <div className="mt-10 text-center">
         <button className="bg-white border border-slate-200 text-slate-600 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm">
            Załaduj więcej
         </button>
      </div>
    </section>
  );
}