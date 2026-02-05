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
      <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-8">
         <div className="relative">
            <span className="text-brand-primary font-bold uppercase tracking-widest text-xs mb-2 block">Knowledge Base</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none">Centrum Treści</h2>
            <div className="absolute -left-6 top-0 w-1 h-full bg-brand-primary rounded-full hidden md:block"></div>
         </div>
         
         {/* Premium Filters Bar */}
         <div className="flex flex-wrap items-center gap-6 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex bg-slate-50 p-1.5 rounded-xl">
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
                        "flex items-center gap-2 px-5 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-wide transition-all duration-300",
                        activeFormat === f.id 
                           ? "bg-white text-slate-900 shadow-md ring-1 ring-black/5 transform scale-105" 
                           : "text-slate-500 hover:text-slate-900 hover:bg-white/50"
                     )}
                  >
                     {f.icon && <f.icon className={cn("w-3.5 h-3.5", activeFormat === f.id ? "text-brand-primary" : "text-slate-400")} />}
                     {f.label}
                  </button>
               ))}
            </div>

            <div className="h-8 w-px bg-slate-200 hidden lg:block"></div>

            <div className="flex gap-3">
               <select className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-700 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all hover:border-slate-300 cursor-pointer">
                  <option>Temat: Wszystkie</option>
                  <option>Rak Płuca</option>
                  <option>Rak Piersi</option>
               </select>
               <select className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-700 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all hover:border-slate-300 cursor-pointer">
                  <option>Sortuj: Najnowsze</option>
                  <option>Popularne</option>
                  <option>CME</option>
               </select>
            </div>
         </div>
      </div>

      {/* Bento Grid - Enhanced */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 auto-rows-fr">
         
         {/* Large Featured Card (2 cols) - Immersive */}
         <div className="md:col-span-2 group cursor-pointer relative rounded-[32px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full min-h-[420px] bg-slate-900 ring-1 ring-white/10">
            <img src={contentItems[0].image} className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
            
            <div className="absolute top-6 left-6 flex gap-3">
               <span className="bg-brand-primary text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-brand-primary/20">
                  <Play className="w-3 h-3 fill-white" /> Featured Video
               </span>
               {contentItems[0].cme && (
                  <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1.5 rounded-full text-[10px] font-bold uppercase">
                     {contentItems[0].cme} pkt CME
                  </span>
               )}
            </div>
            
            <div className="absolute bottom-0 left-0 p-10 w-full">
               <span className="text-brand-light font-black text-[10px] uppercase tracking-widest mb-3 block animate-fadeIn">{contentItems[0].tag}</span>
               <h3 className="text-3xl lg:text-4xl font-black text-white mb-4 leading-tight group-hover:text-brand-light transition-colors drop-shadow-md">
                  {contentItems[0].title}
               </h3>
               <div className="flex items-center gap-6 text-xs text-slate-300 font-bold tracking-wide">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-slate-900"></div>
                      {contentItems[0].author}
                   </div>
                   <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                   <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {contentItems[0].duration}</span>
               </div>
            </div>
         </div>

         {/* Medium Cards - Glass Style */}
         {contentItems.slice(1, 3).map((item) => (
            <div key={item.id} className="glass-card bg-white p-0 overflow-hidden group cursor-pointer flex flex-col hover:-translate-y-2">
               <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="absolute top-4 left-4">
                     <span className="bg-white/95 backdrop-blur px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                        {item.tag}
                     </span>
                  </div>
                  <div className="absolute bottom-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 border border-white/20">
                     <item.icon className="w-4 h-4" />
                  </div>
               </div>
               <div className="p-6 flex-1 flex flex-col">
                  <h4 className="font-bold text-lg text-slate-900 leading-tight mb-3 group-hover:text-brand-primary transition-colors line-clamp-2">
                     {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 mb-6 leading-relaxed">{item.excerpt}</p>
                  <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                     <span className="flex items-center gap-2 text-slate-600"><User className="w-3 h-3" /> {item.author.split(' ').slice(-1)[0]}</span>
                     <span>{item.date || item.duration}</span>
                  </div>
               </div>
            </div>
         ))}

         {/* Small Cards - List Style */}
         <div className="md:col-span-2 lg:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
             {contentItems.slice(3).map((item) => (
                <div key={item.id} className="bg-white rounded-2xl border border-slate-100 p-4 hover:border-brand-primary/30 hover:shadow-lg transition-all flex items-center gap-5 cursor-pointer group">
                   <div className="w-24 aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 shrink-0 relative group-hover:shadow-md transition-shadow">
                      <img src={item.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                   </div>
                   <div className="min-w-0 py-1">
                      <span className="text-[9px] font-black text-brand-primary uppercase tracking-widest mb-1.5 block">{item.tag}</span>
                      <h4 className="font-bold text-sm text-slate-900 leading-snug truncate group-hover:text-brand-primary transition-colors mb-2">
                         {item.title}
                      </h4>
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold uppercase tracking-wide">
                         <span>{item.date}</span>
                         <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                         <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {item.views}</span>
                      </div>
                   </div>
                </div>
             ))}
             
             {/* Load More Block */}
             <div className="bg-slate-50 rounded-2xl border border-dashed border-slate-300 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-white hover:border-brand-primary hover:text-brand-primary transition-all group">
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white group-hover:border-transparent transition-all shadow-sm">
                   <ArrowRight className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-brand-primary">Załaduj więcej</span>
             </div>
         </div>

      </div>
    </section>
  );
}