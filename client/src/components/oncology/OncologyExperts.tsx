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
    <section className="py-16">
        {/* Carousel Container */}
        <div className="relative bg-gradient-to-br from-white to-slate-50 border border-slate-100 rounded-[40px] p-12 shadow-card overflow-hidden">
           {/* Background Decor */}
           <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-rose-50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>

           <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
              {/* Photo & Status */}
              <div className="relative shrink-0 group">
                 <div className="w-[180px] h-[180px] rounded-full p-2 bg-white shadow-xl">
                    <img src={experts[activeSlide].image} className="w-full h-full rounded-full object-cover border-4 border-slate-50" />
                 </div>
                 {experts[activeSlide].isOnline && (
                    <div className="absolute bottom-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg flex items-center gap-2 border border-slate-100">
                       <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                       <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Online</span>
                    </div>
                 )}
              </div>

              {/* Info Content */}
              <div className="flex-1 text-center md:text-left">
                 <div className="mb-2">
                    <span className="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em]">Ekspert Tygodnia</span>
                 </div>
                 <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 leading-tight">{experts[activeSlide].name}</h3>
                 <p className="text-sm font-medium text-slate-500 mb-6 uppercase tracking-wide">{experts[activeSlide].title}, {experts[activeSlide].institution}</p>
                 
                 <blockquote className="text-xl md:text-2xl font-serif italic text-slate-700 mb-8 leading-relaxed max-w-2xl">
                    "{experts[activeSlide].quote}"
                 </blockquote>
                 
                 <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <button className="btn-modern px-8 text-xs shadow-rose-500/20">Profil Eksperta</button>
                    <button className="px-8 py-3.5 rounded-full border border-slate-200 text-slate-600 font-bold text-xs uppercase tracking-wide hover:border-rose-500 hover:text-rose-500 transition-all bg-white">Zadaj Pytanie</button>
                 </div>
              </div>
              
              {/* Stats Column */}
              <div className="hidden lg:flex flex-col gap-4 border-l border-slate-200 pl-12 min-w-[200px]">
                 <div className="text-center">
                    <span className="block text-3xl font-black text-slate-900">{experts[activeSlide].stats.articles}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Artykuły</span>
                 </div>
                 <div className="w-full h-px bg-slate-100"></div>
                 <div className="text-center">
                    <span className="block text-3xl font-black text-slate-900">{experts[activeSlide].stats.video}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Video</span>
                 </div>
                 <div className="w-full h-px bg-slate-100"></div>
                 <div className="text-center">
                    <span className="block text-3xl font-black text-slate-900">{experts[activeSlide].stats.podcast}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Podcasty</span>
                 </div>
              </div>
           </div>

           {/* Navigation */}
           <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
              {experts.map((_, idx) => (
                 <button 
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    className={cn("h-1.5 rounded-full transition-all duration-300", activeSlide === idx ? "bg-rose-500 w-8" : "bg-slate-200 w-2 hover:bg-slate-300")}
                 />
              ))}
           </div>
           
           <button onClick={() => setActiveSlide(prev => (prev === 0 ? experts.length - 1 : prev - 1))} className="absolute top-1/2 -translate-y-1/2 left-4 w-12 h-12 bg-white shadow-card rounded-full text-slate-400 hover:text-rose-500 flex items-center justify-center transition-all hover:scale-110 z-20"><ChevronLeft className="w-6 h-6" /></button>
           <button onClick={() => setActiveSlide(prev => (prev === experts.length - 1 ? 0 : prev + 1))} className="absolute top-1/2 -translate-y-1/2 right-4 w-12 h-12 bg-white shadow-card rounded-full text-slate-400 hover:text-rose-500 flex items-center justify-center transition-all hover:scale-110 z-20"><ChevronRight className="w-6 h-6" /></button>
        </div>
    </section>
  );
}