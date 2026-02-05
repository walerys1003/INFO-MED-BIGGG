import React, { useState } from 'react';
import { Play, Mic, FileText, ChevronRight, Share2, Bookmark } from 'lucide-react';
import { cn } from "@/lib/utils";

const multimediaData = {
  video: [
    {
      id: 1,
      title: "Depresja 2026 - nowe horyzonty diagnostyki",
      duration: "12:34",
      category: "PSYCHIATRIA",
      image: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=400",
      type: "video"
    },
    {
      id: 2,
      title: "Ablacja FA - transmisja na żywo z sali",
      duration: "45:00",
      category: "KARDIOLOGIA",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400",
      type: "video"
    }
  ],
  audio: [
    {
      id: 3,
      title: "Standardy leczenia POChP w 2026",
      duration: "32 min",
      category: "PULMONOLOGIA",
      image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400",
      type: "audio"
    },
    {
      id: 4,
      title: "Mikrobiom a odporność - podcast ekspercki",
      duration: "28 min",
      category: "IMMUNOLOGIA",
      image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=400",
      type: "audio"
    }
  ],
  infographics: [
    {
      id: 5,
      title: "Algorytm postępowania w nadciśnieniu",
      duration: "PDF 2.4MB",
      category: "KARDIOLOGIA",
      image: "https://images.unsplash.com/photo-1504868584819-f8e90526354c?auto=format&fit=crop&q=80&w=400",
      type: "document"
    }
  ]
};

export function MultimediaHub() {
  const [activeTab, setActiveTab] = useState<'video' | 'audio' | 'infographics'>('video');

  const tabs = [
    { id: 'video', label: 'VIDEO', icon: Play },
    { id: 'audio', label: 'PODCASTY', icon: Mic },
    { id: 'infographics', label: 'INFOGRAFIKI', icon: FileText },
  ];

  const currentItems = multimediaData[activeTab];

  return (
    <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden flex flex-col h-full shadow-sm">
      <div className="bg-white border-b border-slate-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[13px] font-black uppercase tracking-[0.2em] text-slate-800 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[--color-brand-primary] rounded-full"></span>
            Multimedia Info Med
          </h2>
          <button className="text-[10px] font-bold text-slate-400 hover:text-[--color-brand-primary] transition-colors uppercase tracking-widest flex items-center gap-1">
            Zobacz wszystkie <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="flex p-1 bg-slate-100 rounded-xl gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] font-black transition-all duration-300",
                  activeTab === tab.id 
                    ? "bg-white text-[--color-brand-primary] shadow-sm scale-[1.02]" 
                    : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
                )}
              >
                <Icon className={cn("w-3.5 h-3.5", activeTab === tab.id ? "fill-current" : "")} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {currentItems.map((item) => (
          <div key={item.id} className="group relative flex gap-4 bg-white p-3 rounded-xl border border-slate-100 hover:border-[--color-brand-primary]/30 hover:shadow-md transition-all duration-300">
            <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                {activeTab === 'video' && <Play className="w-6 h-6 text-white fill-current" />}
                {activeTab === 'audio' && <Mic className="w-6 h-6 text-white" />}
                {activeTab === 'infographics' && <FileText className="w-6 h-6 text-white" />}
              </div>
              <div className="absolute bottom-1 right-1 bg-black/60 backdrop-blur-md text-[8px] font-bold text-white px-1.5 py-0.5 rounded">
                {item.duration}
              </div>
            </div>

            <div className="flex flex-col justify-between py-0.5 flex-1 min-w-0">
              <div>
                <div className="text-[8px] font-black text-[--color-brand-primary] uppercase tracking-widest mb-1">
                  ● {item.category}
                </div>
                <h3 className="text-[11px] font-bold text-slate-900 leading-snug group-hover:text-[--color-brand-primary] transition-colors line-clamp-2">
                  {item.title}
                </h3>
              </div>
              
              <div className="flex items-center gap-2">
                <button className="flex-1 bg-slate-900 hover:bg-[--color-brand-primary] text-white text-[9px] font-black py-1.5 rounded-lg transition-colors uppercase tracking-wider flex items-center justify-center gap-1.5">
                  {activeTab === 'video' ? 'Oglądaj' : activeTab === 'audio' ? 'Słuchaj' : 'Pobierz'}
                  <ChevronRight className="w-2.5 h-2.5" />
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:text-[--color-brand-primary] hover:border-[--color-brand-primary] transition-all">
                  <Bookmark className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 pt-0">
        <div className="bg-gradient-to-r from-[--color-brand-primary] to-indigo-600 rounded-xl p-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
          <p className="text-[10px] font-bold text-white/80 uppercase tracking-widest mb-1 relative z-10">Premium Content</p>
          <h4 className="text-[13px] font-black text-white leading-tight relative z-10">Dostęp do bazy ponad 5000+ materiałów wideo</h4>
          <button className="mt-3 w-full bg-white text-slate-900 text-[10px] font-black py-2 rounded-lg hover:bg-slate-50 transition-colors uppercase tracking-wider relative z-10">
            Odblokuj dostęp
          </button>
        </div>
      </div>
    </div>
  );
}

export default MultimediaHub;
