import { Play, Download, Share2, Clock, CheckCircle2, MessageSquare, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function OncologyVideoHub() {
  const [activeTab, setActiveTab] = useState("chapters");

  return (
    <section className="py-24 bg-[#0F172A] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 relative z-10">
        <div className="flex items-end justify-between mb-12">
           <div>
              <span className="text-[#EF4444] font-bold uppercase tracking-widest text-xs mb-3 block">Multimedia Library</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">Video Hub</h2>
           </div>
           <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-md transition-all border border-white/10">
              Zobacz wszystkie
           </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           
           {/* Main Player Card */}
           <div className="lg:col-span-8">
              <div className="relative aspect-video rounded-[32px] overflow-hidden shadow-2xl shadow-black/50 group border border-white/10">
                 <img src="https://source.unsplash.com/random/1200x800?surgery" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                 
                 <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-20 h-20 bg-[#EF4444] rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(239,68,68,0.4)] hover:scale-110 transition-transform duration-300">
                       <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </button>
                 </div>

                 <div className="absolute bottom-0 left-0 w-full p-8 md:p-10">
                    <div className="flex items-center gap-3 mb-3">
                       <span className="bg-[#EF4444] text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                          Nowość
                       </span>
                       <span className="text-slate-300 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                          <Clock className="w-4 h-4" /> 45 min
                       </span>
                    </div>
                    <h3 className="text-3xl font-bold mb-2">Leczenie systemowe raka nerkowokomórkowego</h3>
                    <div className="flex items-center gap-4 text-sm text-slate-300">
                       <span className="flex items-center gap-2"><Award className="w-4 h-4 text-[#EF4444]" /> 2 pkt CME</span>
                       <span>•</span>
                       <span>Prof. P. Wysocki</span>
                    </div>
                 </div>
              </div>
           </div>

           {/* Side Playlist */}
           <div className="lg:col-span-4 flex flex-col gap-4 h-full">
              {[1, 2, 3].map((i) => (
                 <div key={i} className="flex-1 bg-white/5 hover:bg-white/10 border border-white/5 rounded-[24px] p-4 flex gap-4 cursor-pointer group transition-all">
                    <div className="w-32 aspect-video bg-black/50 rounded-xl overflow-hidden relative shrink-0">
                       <img src={`https://source.unsplash.com/random/400x300?medical,${i}`} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                       <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-bold px-1.5 rounded">12:45</div>
                    </div>
                    <div className="flex flex-col justify-center">
                       <h4 className="text-sm font-bold text-white leading-tight mb-1 group-hover:text-[#EF4444] transition-colors line-clamp-2">
                          Immunoterapia w raku pęcherza moczowego
                       </h4>
                       <span className="text-xs text-slate-400">Dr A. Kowalska</span>
                    </div>
                 </div>
              ))}
              <div className="mt-auto bg-[#EF4444] rounded-[24px] p-6 text-center cursor-pointer hover:bg-[#dc2626] transition-colors shadow-lg shadow-red-900/20">
                 <h4 className="text-white font-bold text-lg mb-1">Dostęp Premium</h4>
                 <p className="text-white/80 text-xs">Odblokuj pełną bibliotekę 850+ wykładów</p>
              </div>
           </div>

        </div>
      </div>
    </section>
  );
}