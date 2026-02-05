import { useState } from "react";
import { ArrowRight, MessageSquare, Play, User, Activity, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const experts = [
  {
    id: 1,
    name: "Prof. dr hab. n. med. Anna Kowalska",
    title: "Kierownik Kliniki Onkologii",
    institution: "Centrum Onkologii - Instytut, Warszawa",
    specialization: "Rak płuca, Immunoterapia, CAR-T",
    image: "https://source.unsplash.com/random/200x200?doctor,woman,1",
    stats: { articles: 47, video: 23, podcast: 12 },
    quote: "Immunoterapia zrewolucjonizowała leczenie raka płuca. Dziś możemy mówić o wieloletnich przeżyciach.",
    isOnline: true
  },
  {
    id: 2,
    name: "Prof. dr hab. Jan Nowak",
    title: "Onkolog Kliniczny",
    institution: "Uniwersyteckie Centrum Kliniczne, Gdańsk",
    specialization: "Nowotwory przewodu pokarmowego",
    image: "https://source.unsplash.com/random/200x200?doctor,man,2",
    stats: { articles: 32, video: 15, podcast: 8 },
    quote: "Diagnostyka molekularna to klucz do personalizacji terapii w nowotworach jelita grubego.",
    isOnline: false
  },
  {
    id: 3,
    name: "Dr n. med. Maria Wisniewska",
    title: "Radioterapeuta",
    institution: "Narodowy Instytut Onkologii, Gliwice",
    specialization: "Radiochirurgia, Nowotwory OUN",
    image: "https://source.unsplash.com/random/200x200?doctor,woman,3",
    stats: { articles: 28, video: 10, podcast: 5 },
    quote: "Precyzyjna radioterapia pozwala oszczędzić zdrowe tkanki, maksymalizując efekt terapeutyczny.",
    isOnline: true
  },
  {
    id: 4,
    name: "Prof. dr hab. Tomasz Zieliński",
    title: "Chirurg Onkolog",
    institution: "Wielkopolskie Centrum Onkologii",
    specialization: "Chirurgia piersi, Rekonstrukcje",
    image: "https://source.unsplash.com/random/200x200?doctor,man,4",
    stats: { articles: 55, video: 40, podcast: 20 },
    quote: "Jakość życia pacjentek po mastektomii jest dla nas tak samo ważna jak wyleczenie.",
    isOnline: false
  }
];

export function OncologyExperts() {
  const [activeExpert, setActiveExpert] = useState(experts[0]);

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Meet the Masters</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">Nasi Eksperci Onkologii</h2>
          </div>
          <button className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-[#C41E3A] flex items-center gap-2 transition-colors">
            Wszyscy eksperci <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Carousel / Grid */}
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
          {experts.map((expert) => (
            <div key={expert.id} className="min-w-[320px] md:min-w-[400px] bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all snap-center group">
              <div className="flex items-start justify-between mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-slate-100 group-hover:border-[#C41E3A] transition-colors">
                    <img src={expert.image} alt={expert.name} className="w-full h-full object-cover" />
                  </div>
                  {expert.isOnline && (
                    <span className="absolute bottom-0 right-0 w-5 h-5 bg-emerald-500 border-4 border-white rounded-full" title="Online"></span>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                   <span className="text-[10px] font-black uppercase tracking-widest bg-slate-100 px-2 py-1 rounded text-slate-500 self-end">
                      {expert.stats.articles} art.
                   </span>
                   <span className="text-[10px] font-black uppercase tracking-widest bg-slate-100 px-2 py-1 rounded text-slate-500 self-end">
                      {expert.stats.video} video
                   </span>
                </div>
              </div>

              <h3 className="font-bold text-lg leading-tight text-slate-900 mb-1">{expert.name}</h3>
              <p className="text-xs text-slate-500 font-medium mb-4">{expert.title}</p>
              
              <div className="mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C41E3A] block mb-1">Specjalizacja</span>
                <p className="text-sm font-medium text-slate-700">{expert.specialization}</p>
              </div>

              <blockquote className="text-xs italic text-slate-500 border-l-2 border-[#C41E3A] pl-4 mb-6 leading-relaxed">
                "{expert.quote}"
              </blockquote>

              <div className="grid grid-cols-3 gap-2">
                <button className="col-span-1 bg-slate-50 hover:bg-slate-100 text-slate-900 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors">
                  Profil
                </button>
                <button className="col-span-1 bg-slate-50 hover:bg-slate-100 text-slate-900 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors flex items-center justify-center">
                  <Play className="w-3 h-3" /> Video
                </button>
                <button className="col-span-1 bg-[#C41E3A] hover:bg-[#8B0000] text-white py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors">
                  Pytanie
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Q&A Section */}
        <div className="mt-12 bg-white rounded-3xl p-8 border border-slate-200 shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full -mr-16 -mt-16 z-0"></div>
           
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
             <div className="lg:col-span-4">
               <div className="flex items-center gap-3 mb-4">
                 <div className="w-10 h-10 bg-[#C41E3A]/10 rounded-full flex items-center justify-center">
                   <MessageSquare className="w-5 h-5 text-[#C41E3A]" />
                 </div>
                 <h3 className="text-xl font-black text-slate-900">Zadaj Pytanie Ekspertowi</h3>
               </div>
               <p className="text-slate-500 text-sm leading-relaxed mb-6">
                 Masz trudny przypadek kliniczny? Wątpliwości diagnostyczne? Nasi eksperci odpowiedzą na Twoje pytania w ciągu 48 godzin.
               </p>
               <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                 <span className="flex items-center gap-1"><Activity className="w-4 h-4 text-emerald-500" /> 4 ekspertów online</span>
                 <span>•</span>
                 <span>Śr. czas odp: 4h 12m</span>
               </div>
             </div>

             <div className="lg:col-span-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                 <div>
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Wybierz Eksperta</label>
                   <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-[#C41E3A] transition-colors appearance-none">
                     {experts.map(e => <option key={e.id}>{e.name}</option>)}
                   </select>
                 </div>
                 <div>
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Temat Pytania</label>
                   <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-[#C41E3A] transition-colors appearance-none">
                     <option>Diagnostyka</option>
                     <option>Terapie lekowe</option>
                     <option>Radioterapia</option>
                     <option>Inne</option>
                   </select>
                 </div>
               </div>
               <div className="mb-6">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Treść Pytania</label>
                  <textarea className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-[#C41E3A] transition-colors min-h-[120px]" placeholder="Opisz przypadek lub zadaj pytanie..."></textarea>
               </div>
               <div className="flex justify-end">
                 <button className="bg-[#C41E3A] hover:bg-[#8B0000] text-white px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-colors flex items-center gap-2 shadow-lg shadow-red-900/20">
                   <Send className="w-4 h-4" /> Wyślij Pytanie
                 </button>
               </div>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
}