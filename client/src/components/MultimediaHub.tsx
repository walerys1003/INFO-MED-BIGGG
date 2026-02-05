import React, { useState } from 'react';
import { Play, Mic, FileText, ChevronRight, Share2, Bookmark } from 'lucide-react';
import { cn } from "@/lib/utils";

const multimediaData = {
  video: [
    {
      id: 1,
      title: "Depresja 2026 - nowe horyzonty diagnostyki",
      excerpt: "Najnowsze wytyczne dotyczące wczesnego wykrywania zaburzeń nastroju przy użyciu nowoczesnych narzędzi cyfrowych.",
      duration: "12:34",
      category: "PSYCHIATRIA",
      image: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=400",
      type: "video"
    },
    {
      id: 2,
      title: "Ablacja FA - transmisja na żywo z sali",
      excerpt: "Praktyczny pokaz techniki ablacji podłoża migotania przedsionków w czasie rzeczywistym z komentarzem eksperckim.",
      duration: "45:00",
      category: "KARDIOLOGIA",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400",
      type: "video"
    },
    {
      id: 6,
      title: "Nowoczesne techniki obrazowania serca 3D",
      excerpt: "Przegląd najnowszych systemów wizualizacji struktur serca wspomagających zabiegi elektrofizjologiczne.",
      duration: "21:15",
      category: "KARDIOLOGIA",
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=400",
      type: "video"
    }
  ],
  audio: [
    {
      id: 3,
      title: "Standardy leczenia POChP w 2026",
      excerpt: "Podsumowanie zmian w terapii wziewnej i nowych cząsteczek dopuszczonych do obrotu w bieżącym roku.",
      duration: "32 min",
      category: "PULMONOLOGIA",
      image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400",
      type: "audio"
    }
  ],
  infographics: [
    {
      id: 4,
      title: "Statystyki zachorowalności na grypę",
      excerpt: "Wizualizacja danych epidemiologicznych z podziałem na regiony i grupy wiekowe w sezonie 2025/26.",
      duration: "PDF 1.2MB",
      category: "INFEKCJOLOGIA",
      image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=400",
      type: "document"
    }
  ],
  guidelines: [
    {
      id: 5,
      title: "Algorytm postępowania w nadciśnieniu",
      excerpt: "Kluczowe kroki diagnostyczne i terapeutyczne u pacjentów z nadciśnieniem tętniczym opornym.",
      duration: "PDF 2.4MB",
      category: "KARDIOLOGIA",
      image: "https://images.unsplash.com/photo-1504868584819-f8e90526354c?auto=format&fit=crop&q=80&w=400",
      type: "document"
    }
  ]
};

export function MultimediaHub() {
  const [activeTab, setActiveTab] = useState<keyof typeof multimediaData>('video');

  const tabs: { id: keyof typeof multimediaData; label: string; icon: any }[] = [
    { id: 'video', label: 'WIDEO', icon: Play },
    { id: 'audio', label: 'AUDIO', icon: Mic },
    { id: 'infographics', label: 'INFOGRAFIKI', icon: FileText },
    { id: 'guidelines', label: 'WYTYCZNE', icon: FileText },
  ];

  const currentItems = multimediaData[activeTab] || [];

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-6 bg-[--color-brand-primary]"></div>
        <h3 className="text-xl font-bold uppercase tracking-wider text-slate-900">Multimedia</h3>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col h-full shadow-sm">
        <div className="bg-white border-b border-slate-100 p-4">
          <div className="flex p-1 bg-slate-100 rounded-xl gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[9px] font-black transition-all duration-300",
                    activeTab === tab.id 
                      ? "bg-white text-[--color-brand-primary] shadow-sm scale-[1.02]" 
                      : "text-slate-500 hover:text-slate-700 hover:bg-white/50"
                  )}
                >
                  <Icon className={cn("w-3 h-3", activeTab === tab.id ? "fill-current" : "")} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {currentItems.map((item) => (
            <div key={item.id} className="group relative flex gap-4 bg-white p-3 rounded-xl border border-slate-100 hover:border-[--color-brand-primary]/30 hover:shadow-md transition-all duration-300 overflow-hidden">
              <div className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  {activeTab === 'video' && <Play className="w-6 h-6 text-white fill-current opacity-80 group-hover:scale-110 transition-transform" />}
                  {activeTab === 'audio' && <Mic className="w-6 h-6 text-white opacity-80" />}
                  {activeTab === 'infographics' && <FileText className="w-6 h-6 text-white opacity-80" />}
                  {activeTab === 'guidelines' && <FileText className="w-6 h-6 text-white opacity-80" />}
                </div>
                <div className="absolute bottom-1 right-1 bg-black/70 backdrop-blur-md text-[8px] font-bold text-white px-1.5 py-0.5 rounded">
                  {item.duration}
                </div>
              </div>

              <div className="flex flex-col justify-between py-0.5 flex-1 min-w-0">
                <div className="mb-2">
                  <div className="text-[8px] font-black text-[--color-brand-primary] uppercase tracking-widest mb-1">
                    ● {item.category}
                  </div>
                  <h3 className="text-[11px] font-bold text-slate-900 leading-tight group-hover:text-[--color-brand-primary] transition-colors mb-1 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-[9px] text-slate-500 leading-normal line-clamp-2">
                    {item.excerpt}
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <button className="flex items-center gap-1.5 bg-slate-900 hover:bg-[--color-brand-primary] text-white text-[8px] font-black px-3 py-1.5 rounded-lg transition-all duration-300 uppercase tracking-wider group/btn">
                    {activeTab === 'video' ? 'Oglądaj' : activeTab === 'audio' ? 'Słuchaj' : 'Pobierz'}
                    <ChevronRight className="w-2.5 h-2.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                  <span className="text-[7px] font-black uppercase tracking-[0.1em] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-sm border border-emerald-100 flex items-center gap-1 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all cursor-default">
                    Dostęp bezpłatny
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default MultimediaHub;
