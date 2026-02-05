import { useState } from "react";
import { ArrowRight, MessageSquare, Play, User, Send, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const experts = [
  {
    id: 1,
    name: "Prof. dr hab. Anna Kowalska",
    title: "Kierownik Kliniki Onkologii",
    institution: "Centrum Onkologii, W-wa",
    specialization: ["Rak płuca", "Immunoterapia"],
    image: "https://source.unsplash.com/random/200x200?doctor,woman,1",
    stats: { articles: 47, video: 23, podcast: 12 },
    quote: "Immunoterapia zrewolucjonizowała leczenie raka płuca. Dziś możemy mówić o wieloletnich przeżyciach.",
    isOnline: true
  },
  {
    id: 2,
    name: "Prof. dr hab. Jan Nowak",
    title: "Onkolog Kliniczny",
    institution: "UCK Gdańsk",
    specialization: ["Nowotwory GI"],
    image: "https://source.unsplash.com/random/200x200?doctor,man,2",
    stats: { articles: 32, video: 15, podcast: 8 },
    quote: "Diagnostyka molekularna to klucz do personalizacji terapii.",
    isOnline: false
  },
  {
    id: 3,
    name: "Dr n. med. Maria Wisniewska",
    title: "Radioterapeuta",
    institution: "NIO Gliwice",
    specialization: ["Radiochirurgia", "OUN"],
    image: "https://source.unsplash.com/random/200x200?doctor,woman,3",
    stats: { articles: 28, video: 10, podcast: 5 },
    quote: "Precyzyjna radioterapia pozwala oszczędzić zdrowe tkanki.",
    isOnline: true
  }
];

export function OncologyExperts() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold text-slate-900 uppercase tracking-tight">Nasi Eksperci Onkologii</h2>
          <button className="text-xs font-bold uppercase tracking-widest text-[#C41E3A] border border-[#C41E3A] px-4 py-2 rounded-lg hover:bg-[#C41E3A] hover:text-white transition-colors">
            Wszyscy eksperci
          </button>
        </div>

        {/* Experts Carousel (Desktop View - 1 Large Card) */}
        <div className="relative bg-white border border-slate-100 rounded-[24px] p-8 shadow-sm mb-16">
           <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              {/* Photo */}
              <div className="relative shrink-0">
                 <div className="w-[100px] h-[100px] rounded-full p-1 bg-gradient-to-br from-slate-100 to-slate-200">
                    <img src={experts[activeSlide].image} className="w-full h-full rounded-full object-cover" />
                 </div>
                 {experts[activeSlide].isOnline && (
                    <div className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" title="Online"></div>
                 )}
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                 <h3 className="text-2xl font-bold text-slate-900 mb-1">{experts[activeSlide].name}</h3>
                 <p className="text-sm text-slate-500 mb-2">{experts[activeSlide].title}, {experts[activeSlide].institution}</p>
                 <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                    {experts[activeSlide].specialization.map(s => (
                       <span key={s} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide">{s}</span>
                    ))}
                 </div>
                 <div className="flex justify-center md:justify-start gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-6 font-mono">
                    <span>{experts[activeSlide].stats.articles} Artykułów</span>
                    <span>{experts[activeSlide].stats.video} Video</span>
                    <span>{experts[activeSlide].stats.podcast} Podcastów</span>
                 </div>
                 <blockquote className="text-lg italic text-slate-700 border-l-4 border-[#C41E3A] pl-4 mb-6 leading-relaxed">
                    "{experts[activeSlide].quote}"
                 </blockquote>
                 
                 <div className="flex gap-4 justify-center md:justify-start">
                    <button className="btn-secondary py-2 px-6 text-xs">Profil</button>
                    <button className="btn-primary py-2 px-6 text-xs bg-[#C41E3A] text-white">Zadaj pytanie</button>
                    <button className="flex items-center gap-2 text-slate-600 font-bold text-xs px-4 hover:text-[#C41E3A]"><Play className="w-4 h-4" /> Video</button>
                 </div>
              </div>
           </div>

           {/* Navigation Dots */}
           <div className="flex justify-center gap-2 mt-8">
              {experts.map((_, idx) => (
                 <button 
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    className={cn("w-2 h-2 rounded-full transition-all", activeSlide === idx ? "bg-[#C41E3A] w-6" : "bg-slate-200")}
                 />
              ))}
           </div>
           
           {/* Arrow Nav */}
           <button onClick={() => setActiveSlide(prev => (prev === 0 ? experts.length - 1 : prev - 1))} className="absolute top-1/2 -translate-y-1/2 left-4 p-2 bg-white shadow-md rounded-full text-slate-400 hover:text-[#C41E3A] border border-slate-100"><ChevronLeft className="w-6 h-6" /></button>
           <button onClick={() => setActiveSlide(prev => (prev === experts.length - 1 ? 0 : prev + 1))} className="absolute top-1/2 -translate-y-1/2 right-4 p-2 bg-white shadow-md rounded-full text-slate-400 hover:text-[#C41E3A] border border-slate-100"><ChevronRight className="w-6 h-6" /></button>
        </div>

        {/* Q&A Form Section */}
        <div className="bg-slate-100 rounded-[16px] p-8 border border-slate-200">
           <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#C41E3A]" /> ZADAJ PYTANIE EKSPERTOWI
           </h3>
           
           <div className="grid grid-cols-1 lg:grid-cols-[200px_200px_1fr_auto] gap-4 items-end">
              <div>
                 <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 block">Wybierz Eksperta</label>
                 <select className="w-full bg-white border border-slate-300 rounded-[12px] px-4 py-3 text-sm focus:border-[#C41E3A] outline-none font-medium text-slate-700">
                    {experts.map(e => <option key={e.id}>{e.name}</option>)}
                 </select>
              </div>
              <div>
                 <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 block">Temat</label>
                 <select className="w-full bg-white border border-slate-300 rounded-[12px] px-4 py-3 text-sm focus:border-[#C41E3A] outline-none font-medium text-slate-700">
                    <option>Konsultacja przypadku</option>
                    <option>Pytanie o lek</option>
                    <option>Inne</option>
                 </select>
              </div>
              <div>
                 <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2 block">Treść Pytania</label>
                 <input type="text" placeholder="Wpisz swoje pytanie..." className="w-full bg-white border border-slate-300 rounded-[12px] px-4 py-3 text-sm focus:border-[#C41E3A] outline-none" />
              </div>
              <div>
                 <button className="bg-[#1A1A1A] hover:bg-black text-white px-8 py-3 rounded-[12px] text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2 h-[46px]">
                    Wyślij
                 </button>
              </div>
           </div>
           <p className="text-[10px] text-slate-400 mt-3 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Gwarantowana odpowiedź w ciągu 48h
           </p>
        </div>

      </div>
    </section>
  );
}