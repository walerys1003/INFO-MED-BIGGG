import { useState } from "react";
import { ArrowRight, MessageSquare, Play, User, Activity, Send, CheckCircle2 } from "lucide-react";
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
  },
  {
    id: 5,
    name: "Dr hab. med. Piotr Adamski",
    title: "Hematolog",
    institution: "Szpital Uniwersytecki w Krakowie",
    specialization: "Chłoniaki, Białaczki",
    image: "https://source.unsplash.com/random/200x200?doctor,man,5",
    stats: { articles: 12, video: 5, podcast: 2 },
    quote: "Nowe schematy leczenia chłoniaków agresywnych dają nadzieję nawet w opornych przypadkach.",
    isOnline: true
  }
];

export function OncologyExperts() {
  const [activeExpert, setActiveExpert] = useState(experts[0]);

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Board of Experts</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">Nasi Eksperci Onkologii</h2>
          </div>
          <button className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-[#C41E3A] flex items-center gap-2 transition-colors">
            Wszyscy eksperci ({experts.length}) <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Horizontal Scroll Carousel */}
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
          {experts.map((expert) => (
            <div key={expert.id} className="min-w-[300px] max-w-[350px] bg-white rounded-none border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all snap-center group p-6 relative">
              
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-100 group-hover:border-[#C41E3A] transition-colors">
                    <img src={expert.image} alt={expert.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                  {expert.isOnline && (
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full shadow-sm animate-pulse" title="Online"></span>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-base leading-tight text-slate-900">{expert.name}</h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wide mt-1 line-clamp-1">{expert.title}</p>
                </div>
              </div>
              
              <div className="mb-6 min-h-[60px]">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#C41E3A] block mb-1">Specjalizacja</span>
                <p className="text-xs font-medium text-slate-700">{expert.specialization}</p>
              </div>

              <blockquote className="text-xs italic text-slate-500 border-l-2 border-[#C41E3A] pl-3 mb-6 leading-relaxed h-[60px] line-clamp-3">
                "{expert.quote}"
              </blockquote>

              <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                 <button className="text-[10px] font-bold uppercase text-slate-500 hover:text-[#C41E3A]">Profil</button>
                 <button className="text-[10px] font-bold uppercase text-slate-500 hover:text-[#C41E3A]">Publikacje</button>
                 <button className="text-[10px] font-bold uppercase text-[#C41E3A] hover:text-[#8B0000]">Q&A</button>
              </div>
            </div>
          ))}
        </div>

        {/* Q&A Form */}
        <div className="mt-8 bg-white border border-slate-200 p-8 shadow-sm">
           <div className="flex flex-col md:flex-row gap-8">
             <div className="md:w-1/3 border-r border-slate-100 pr-8">
               <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                 <MessageSquare className="w-5 h-5 text-[#C41E3A]" /> Zadaj pytanie
               </h3>
               <p className="text-xs text-slate-500 leading-relaxed mb-4">
                 Gwarantujemy odpowiedź w ciągu 48h. Wypełnij formularz obok, aby skonsultować przypadek.
               </p>
               <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg w-fit">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> 3 ekspertów online
               </div>
             </div>

             <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Wybierz Eksperta</label>
                   <select className="w-full bg-slate-50 border border-slate-200 p-2.5 text-xs font-bold text-slate-700 rounded-none focus:border-[#C41E3A] outline-none">
                     {experts.map(e => <option key={e.id}>{e.name}</option>)}
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Temat</label>
                   <select className="w-full bg-slate-50 border border-slate-200 p-2.5 text-xs font-bold text-slate-700 rounded-none focus:border-[#C41E3A] outline-none">
                     <option>Konsultacja przypadku</option>
                     <option>Pytanie o lek</option>
                     <option>Inne</option>
                   </select>
                </div>
                <div className="md:col-span-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1 block">Treść pytania</label>
                   <textarea className="w-full bg-slate-50 border border-slate-200 p-3 text-xs font-medium text-slate-700 rounded-none focus:border-[#C41E3A] outline-none min-h-[80px]" placeholder="Opisz problem..."></textarea>
                </div>
                <div className="md:col-span-2 flex justify-end">
                   <button className="bg-[#C41E3A] hover:bg-[#8B0000] text-white px-6 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-colors shadow-lg shadow-red-900/10">
                     Wyślij zgłoszenie <Send className="w-3 h-3" />
                   </button>
                </div>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
}