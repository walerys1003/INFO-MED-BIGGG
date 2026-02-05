import { useState } from "react";
import { ArrowRight, MessageSquare, Play, User, Activity, Send, CheckCircle2, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const experts = [
  {
    id: 1,
    name: "Prof. Anna Kowalska",
    title: "Kierownik Kliniki Onkologii",
    institution: "Centrum Onkologii, W-wa",
    specialization: "Rak płuca, Immunoterapia",
    image: "https://source.unsplash.com/random/200x200?doctor,woman,1",
    stats: { articles: 47, video: 23 },
    quote: "Immunoterapia to przyszłość.",
    isOnline: true
  },
  {
    id: 2,
    name: "Prof. Jan Nowak",
    title: "Onkolog Kliniczny",
    institution: "UCK Gdańsk",
    specialization: "Nowotwory przewodu pokarmowego",
    image: "https://source.unsplash.com/random/200x200?doctor,man,2",
    stats: { articles: 32, video: 15 },
    quote: "Diagnostyka molekularna to klucz.",
    isOnline: false
  },
  {
    id: 3,
    name: "Dr Maria Wisniewska",
    title: "Radioterapeuta",
    institution: "NIO Gliwice",
    specialization: "Radiochirurgia, OUN",
    image: "https://source.unsplash.com/random/200x200?doctor,woman,3",
    stats: { articles: 28, video: 10 },
    quote: "Precyzja ratuje życie.",
    isOnline: true
  },
  {
    id: 4,
    name: "Prof. T. Zieliński",
    title: "Chirurg Onkolog",
    institution: "WCO Poznań",
    specialization: "Chirurgia piersi",
    image: "https://source.unsplash.com/random/200x200?doctor,man,4",
    stats: { articles: 55, video: 40 },
    quote: "Jakość życia jest priorytetem.",
    isOnline: false
  },
  {
    id: 5,
    name: "Dr Piotr Adamski",
    title: "Hematolog",
    institution: "SU Kraków",
    specialization: "Chłoniaki",
    image: "https://source.unsplash.com/random/200x200?doctor,man,5",
    stats: { articles: 12, video: 5 },
    quote: "Postęp w hematologii jest ogromny.",
    isOnline: true
  }
];

export function OncologyExperts() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-3 block">Board of Experts</span>
            <h2 className="text-4xl font-serif font-bold text-slate-900">Nasi Eksperci</h2>
          </div>
          <button className="group text-xs font-black uppercase tracking-widest text-slate-500 hover:text-[#C41E3A] flex items-center gap-2 transition-colors">
            Wszyscy eksperci <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Carousel */}
        <div className="flex gap-6 overflow-x-auto pb-12 snap-x no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
          {experts.map((expert) => (
            <div key={expert.id} className="min-w-[280px] bg-white rounded-[24px] border border-slate-100 p-6 shadow-xl shadow-slate-200/40 hover:-translate-y-2 transition-transform duration-300 snap-center group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#C41E3A] to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-br from-slate-100 to-slate-200 group-hover:from-[#C41E3A] group-hover:to-purple-600 transition-colors">
                    <img src={expert.image} className="w-full h-full rounded-full object-cover border-2 border-white" />
                  </div>
                  {expert.isOnline && (
                    <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full animate-pulse"></span>
                  )}
                </div>

                <h3 className="font-bold text-lg text-slate-900 mb-1">{expert.name}</h3>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-4">{expert.title}</p>

                <div className="w-full h-px bg-slate-100 mb-4"></div>

                <p className="text-xs font-medium text-slate-600 mb-6 min-h-[40px] line-clamp-2">
                   "{expert.quote}"
                </p>

                <div className="flex gap-2 w-full">
                   <button className="flex-1 py-2 rounded-lg bg-slate-50 text-slate-600 text-[10px] font-bold uppercase tracking-wide hover:bg-slate-100 transition-colors">
                      Profil
                   </button>
                   <button className="flex-1 py-2 rounded-lg bg-[#C41E3A] text-white text-[10px] font-bold uppercase tracking-wide hover:bg-[#a01830] transition-colors shadow-lg shadow-red-500/20">
                      Pytanie
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}