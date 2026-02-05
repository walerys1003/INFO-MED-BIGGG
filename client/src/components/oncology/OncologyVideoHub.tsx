import { Play, List, Download, Share2, Clock, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const playlist = [
  { id: 1, title: "Wstęp: Mechanizm działania", duration: "05:20", active: true },
  { id: 2, title: "Wyniki badania fazy III", duration: "12:45", active: false },
  { id: 3, title: "Profil bezpieczeństwa", duration: "08:10", active: false },
  { id: 4, title: "Dyskusja ekspertów", duration: "15:30", active: false },
  { id: 5, title: "Q&A z widownią", duration: "10:00", active: false },
];

export function OncologyVideoHub() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-12">
           <div>
              <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Video Hub</span>
              <h2 className="text-3xl md:text-4xl font-black text-white">Baza Wiedzy Video</h2>
           </div>
           <div className="flex gap-2">
              {['Webinary', 'Konferencje', 'Wywiady', 'Procedury'].map((cat, i) => (
                 <button key={cat} className={cn("px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide border transition-all", i === 0 ? "bg-white text-black border-white" : "bg-transparent text-slate-400 border-white/20 hover:border-white hover:text-white")}>
                    {cat}
                 </button>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-white/10 rounded-3xl overflow-hidden bg-[#111]">
           
           {/* Player (8 cols) */}
           <div className="lg:col-span-8 relative aspect-video bg-black group">
              <img src="https://source.unsplash.com/random/1200x800?conference" className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <button className="w-20 h-20 rounded-full bg-[#C41E3A] flex items-center justify-center shadow-[0_0_40px_rgba(196,30,58,0.5)] hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-white fill-current ml-1" />
                 </button>
              </div>
              
              {/* Controls Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                 <h3 className="text-xl font-bold mb-1">Nowe standardy w leczeniu raka nerki</h3>
                 <p className="text-sm text-slate-300 mb-4">Prof. P. Wysocki omawia zmiany w programie lekowym na 2026 rok.</p>
                 <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden mb-4 cursor-pointer">
                    <div className="w-1/3 h-full bg-[#C41E3A]"></div>
                 </div>
                 <div className="flex items-center justify-between text-xs font-bold">
                    <span>14:20 / 45:55</span>
                    <div className="flex gap-4">
                       <button className="hover:text-[#C41E3A] transition-colors"><Download className="w-4 h-4" /></button>
                       <button className="hover:text-[#C41E3A] transition-colors"><Share2 className="w-4 h-4" /></button>
                       <button className="hover:text-[#C41E3A] transition-colors">HD</button>
                    </div>
                 </div>
              </div>
           </div>

           {/* Playlist (4 cols) */}
           <div className="lg:col-span-4 border-l border-white/10 flex flex-col h-full max-h-[600px] lg:max-h-auto">
              <div className="p-6 border-b border-white/10 bg-[#1a1a1a]">
                 <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-1">Rozdziały</h4>
                 <h3 className="text-lg font-bold text-white">Spis Treści</h3>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#111]">
                 {playlist.map((item, idx) => (
                    <div key={item.id} className={cn("p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors flex items-center gap-4 group", item.active && "bg-white/5 border-l-4 border-l-[#C41E3A]")}>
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
                          <Play className="w-4 h-4 text-[#C41E3A] fill-current" />
                       ) : (
                          <CheckCircle2 className="w-4 h-4 text-slate-700" />
                       )}
                    </div>
                 ))}
              </div>
              <div className="p-6 border-t border-white/10 bg-[#1a1a1a]">
                 <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors">
                    Pobierz materiały szkoleniowe (PDF)
                 </button>
              </div>
           </div>

        </div>
      </div>
    </section>
  );
}