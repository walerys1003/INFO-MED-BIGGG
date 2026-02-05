import { Play, List, Download, Share2, Clock, CheckCircle2, MessageSquare, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const playlist = [
  { id: 1, title: "Wstęp: Mechanizm działania", duration: "05:20", active: true },
  { id: 2, title: "Wyniki badania fazy III", duration: "12:45", active: false },
  { id: 3, title: "Profil bezpieczeństwa", duration: "08:10", active: false },
  { id: 4, title: "Dyskusja ekspertów", duration: "15:30", active: false },
  { id: 5, title: "Q&A z widownią", duration: "10:00", active: false },
];

export function OncologyVideoHub() {
  const [activeTab, setActiveTab] = useState("chapters");

  return (
    <section className="py-20 bg-black text-white border-t border-slate-800">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-12">
           <div>
              <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Multimedia</span>
              <h2 className="text-3xl md:text-4xl font-black text-white">Video Hub</h2>
           </div>
           <div className="flex gap-2">
              {['Wszystkie', 'Wywiady', 'Webinary', 'Konferencje', 'Procedury'].map((cat, i) => (
                 <button key={cat} className={cn("px-4 py-2 text-xs font-bold uppercase tracking-wide border transition-all", i === 0 ? "bg-white text-black border-white" : "bg-transparent text-slate-400 border-white/20 hover:border-white hover:text-white")}>
                    {cat}
                 </button>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-white/10 bg-[#111]">
           
           {/* Player (8 cols) */}
           <div className="lg:col-span-8 relative aspect-video bg-black group border-r border-white/10">
              <img src="https://source.unsplash.com/random/1200x800?conference" className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <button className="w-20 h-20 bg-[#C41E3A] flex items-center justify-center shadow-[0_0_40px_rgba(196,30,58,0.5)] hover:scale-110 transition-transform rounded-none">
                    <Play className="w-8 h-8 text-white fill-current ml-1" />
                 </button>
              </div>
              
              {/* Controls Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                 <h3 className="text-xl font-bold mb-1">Nowe standardy w leczeniu raka nerki</h3>
                 <p className="text-sm text-slate-300 mb-4">Prof. P. Wysocki omawia zmiany w programie lekowym na 2026 rok.</p>
                 <div className="w-full h-1 bg-white/20 mb-4 cursor-pointer relative">
                    <div className="w-1/3 h-full bg-[#C41E3A]"></div>
                    <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow"></div>
                 </div>
                 <div className="flex items-center justify-between text-xs font-bold">
                    <span>14:20 / 45:55</span>
                    <div className="flex gap-4">
                       <button className="hover:text-[#C41E3A] transition-colors flex items-center gap-1"><Download className="w-4 h-4" /> PDF</button>
                       <button className="hover:text-[#C41E3A] transition-colors flex items-center gap-1"><Share2 className="w-4 h-4" /> Share</button>
                       <button className="hover:text-[#C41E3A] transition-colors">HD</button>
                    </div>
                 </div>
              </div>
           </div>

           {/* Sidebar: Playlist / Notes (4 cols) */}
           <div className="lg:col-span-4 flex flex-col h-full max-h-[600px] lg:max-h-auto">
              {/* Tabs */}
              <div className="flex border-b border-white/10">
                 <button 
                    onClick={() => setActiveTab("chapters")}
                    className={cn("flex-1 py-4 text-xs font-bold uppercase tracking-widest text-center transition-colors", activeTab === "chapters" ? "bg-[#1a1a1a] text-white border-b-2 border-[#C41E3A]" : "text-slate-500 hover:text-white")}
                 >
                    Rozdziały
                 </button>
                 <button 
                    onClick={() => setActiveTab("discussion")}
                    className={cn("flex-1 py-4 text-xs font-bold uppercase tracking-widest text-center transition-colors", activeTab === "discussion" ? "bg-[#1a1a1a] text-white border-b-2 border-[#C41E3A]" : "text-slate-500 hover:text-white")}
                 >
                    Dyskusja
                 </button>
                 <button 
                    onClick={() => setActiveTab("notes")}
                    className={cn("flex-1 py-4 text-xs font-bold uppercase tracking-widest text-center transition-colors", activeTab === "notes" ? "bg-[#1a1a1a] text-white border-b-2 border-[#C41E3A]" : "text-slate-500 hover:text-white")}
                 >
                    Notatki
                 </button>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#111]">
                 {activeTab === "chapters" && (
                    <div className="p-0">
                       {playlist.map((item, idx) => (
                          <div key={item.id} className={cn("p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors flex items-center gap-4 group", item.active && "bg-white/5 border-l-2 border-l-[#C41E3A]")}>
                             <span className={cn("text-xs font-bold w-6 text-center", item.active ? "text-[#C41E3A]" : "text-slate-600 group-hover:text-slate-400")}>
                                {idx + 1}
                             </span>
                             <div className="flex-1">
                                <h5 className={cn("text-sm font-bold mb-1", item.active ? "text-white" : "text-slate-400 group-hover:text-white")}>
                                   {item.title}
                                </h5>
                                <span className="text-[10px] text-slate-600 font-medium group-hover:text-slate-500">{item.duration}</span>
                             </div>
                             {item.active ? (
                                <Play className="w-3 h-3 text-[#C41E3A] fill-current" />
                             ) : (
                                <CheckCircle2 className="w-3 h-3 text-slate-800" />
                             )}
                          </div>
                       ))}
                    </div>
                 )}
                 {activeTab === "discussion" && (
                    <div className="p-6 text-center text-slate-500">
                       <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-20" />
                       <p className="text-xs">Sekcja dyskusji dla zweryfikowanych lekarzy.</p>
                       <button className="mt-4 text-[#C41E3A] text-xs font-bold uppercase underline">Zaloguj się</button>
                    </div>
                 )}
                 {activeTab === "notes" && (
                     <div className="p-6">
                        <textarea className="w-full h-40 bg-[#1a1a1a] border border-white/10 p-3 text-xs text-slate-300 focus:border-[#C41E3A] outline-none mb-2" placeholder="Twoje notatki prywatne..."></textarea>
                        <button className="w-full bg-white/10 hover:bg-white/20 text-white py-2 text-xs font-bold uppercase tracking-widest">Zapisz</button>
                     </div>
                 )}
              </div>

              <div className="p-6 border-t border-white/10 bg-[#1a1a1a]">
                 <button className="w-full bg-[#C41E3A] hover:bg-[#a01830] text-white py-3 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" /> Pobierz Slajdy (PDF)
                 </button>
              </div>
           </div>

        </div>
        
        {/* Next Videos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
           {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="group cursor-pointer">
                 <div className="aspect-video bg-[#1a1a1a] mb-2 relative overflow-hidden border border-white/10">
                    <img src={`https://source.unsplash.com/random/400x300?conference,${i}`} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-2 right-2 bg-black/80 text-white text-[9px] font-bold px-1.5 py-0.5">12:30</div>
                 </div>
                 <h4 className="text-xs font-bold text-slate-300 leading-snug group-hover:text-white line-clamp-2">
                    Postępy w leczeniu raka jelita grubego 2026
                 </h4>
              </div>
           ))}
        </div>

      </div>
    </section>
  );
}