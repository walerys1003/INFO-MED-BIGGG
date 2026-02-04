import { ArrowRight, Play, FileText, TrendingUp, Calendar, MessageSquare, ChevronRight, Clock, User, Download, Radio, BarChart3, Image as ImageIcon, Quote } from "lucide-react";
import { Specialization, Article } from "@/lib/data";

interface BentoProps {
  specialization: Specialization;
  articles: Article[];
  heroImage: string;
}

// --- SHARED HEADER COMPONENT ---
const ModuleHeader = ({ name, color, extra }: { name: string, color: string, extra?: React.ReactNode }) => (
  <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
     <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }}></span>
        <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-900">{name}</h3>
     </div>
     {extra}
  </div>
);

// VARIANT 1: "EDITORIAL CLASSIC"
export function EditorialClassicBento({ specialization, articles, heroImage }: BentoProps) {
  const mainArticle = articles[0];
  const listArticles = articles.slice(1, 4);
  const color = `var(${specialization.colorVar})`;

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
      <ModuleHeader name={specialization.name} color={color} />
      
      <div className="mb-4 cursor-pointer group/img">
         <div className="aspect-[16/9] w-full overflow-hidden rounded-lg mb-3 relative">
            <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105" />
         </div>
         <h4 className="text-sm font-bold text-slate-900 leading-tight mb-2 group-hover:text-rose-700 transition-colors">
            {mainArticle.title}
         </h4>
         <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">
            {mainArticle.excerpt}
         </p>
      </div>

      <div className="mt-auto space-y-2 pt-2 border-t border-slate-50">
         {listArticles.map((article, idx) => (
            <div key={idx} className="flex items-center gap-2 cursor-pointer group/item">
               <span className="w-1 h-1 rounded-full bg-slate-300 group-hover/item:bg-rose-500"></span>
               <h5 className="text-[10px] font-medium text-slate-600 truncate group-hover/item:text-slate-900">
                  {article.title}
               </h5>
            </div>
         ))}
      </div>
    </div>
  );
}

// VARIANT 2: "NEWS WIRE"
export function NewsWireBento({ specialization, articles }: BentoProps) {
  const list = articles.slice(0, 5);
  const color = `var(${specialization.colorVar})`;

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
      <ModuleHeader name={specialization.name} color={color} extra={<span className="text-[8px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded uppercase">Live</span>} />

      <div className="flex flex-col gap-3">
         {list.map((article, idx) => (
            <div key={idx} className="flex gap-3 group/item cursor-pointer">
               <div className="flex flex-col items-center pt-1">
                  <span className="text-[8px] font-bold text-slate-400 font-mono">{idx === 0 ? "14:00" : "12:30"}</span>
                  <div className="w-px h-full bg-slate-100 mt-1 group-last/item:hidden"></div>
               </div>
               <div className="pb-2">
                   <h4 className="text-[11px] font-bold text-slate-900 leading-snug group-hover/item:text-rose-700 transition-colors">
                      {article.title}
                   </h4>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
}

// VARIANT 3: "MEDIA FOCUS"
export function MediaFocusBento({ specialization, articles, heroImage }: BentoProps) {
  const mainArticle = articles[0];
  const color = `var(${specialization.colorVar})`;

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
      <ModuleHeader name={specialization.name} color={color} />
       
       <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden mb-0 group/img cursor-pointer flex-1">
          <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          
          <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover/img:scale-110 transition-transform">
             <Play className="w-3.5 h-3.5 text-white fill-current ml-0.5" />
          </div>

          <div className="absolute bottom-0 left-0 p-4 w-full">
             <span className="inline-block px-2 py-0.5 bg-rose-600 text-white text-[8px] font-bold uppercase tracking-widest rounded mb-2">Wideo</span>
             <h4 className="text-sm font-black text-white leading-tight mb-1">
                {mainArticle.title}
             </h4>
             <span className="text-[9px] text-white/80 font-medium flex items-center gap-1">
                <Clock className="w-3 h-3" /> 4 min
             </span>
          </div>
       </div>
    </div>
  );
}

// VARIANT 4: "OPINION COLUMN"
export function OpinionColumnBento({ specialization, articles }: BentoProps) {
  const mainArticle = articles[0];
  const list = articles.slice(1, 4);
  const color = `var(${specialization.colorVar})`;

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
       <ModuleHeader name={specialization.name} color={color} />

       <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-4 cursor-pointer hover:border-rose-200 transition-colors text-center">
          <div className="w-12 h-12 rounded-full bg-white border border-slate-200 mx-auto mb-2 overflow-hidden p-0.5">
              <img src="https://source.unsplash.com/random/100x100?face" className="w-full h-full rounded-full object-cover" />
          </div>
          <h4 className="text-xs font-bold text-slate-900 leading-snug mb-1 font-serif italic">
             "{mainArticle.title}"
          </h4>
          <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Dr hab. Medyk</span>
       </div>

       <div className="flex flex-col gap-2 mt-auto">
          {list.map((article, idx) => (
             <div key={idx} className="flex items-center justify-between py-1.5 border-b border-slate-50 last:border-0 group/item cursor-pointer">
                <h5 className="text-[10px] font-bold text-slate-700 truncate max-w-[180px] group-hover/item:text-rose-700">
                   {article.title}
                </h5>
                <MessageSquare className="w-3 h-3 text-slate-300" />
             </div>
          ))}
       </div>
    </div>
  );
}

// VARIANT 5: "STAT FOCUS"
export function StatFocusBento({ specialization, articles }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  
  return (
    <div className="flex flex-col h-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
       <ModuleHeader name={specialization.name} color={color} />
       
       <div className="flex-1 flex flex-col justify-center items-center text-center py-2">
          <div className="text-5xl font-black text-slate-900 tracking-tighter mb-1 group-hover:text-rose-600 transition-colors">
             84%
          </div>
          <p className="text-xs font-bold text-slate-600 leading-tight mb-4 max-w-[150px]">
             Wzrost skuteczności immunoterapii w 2026
          </p>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
             <div className="h-full bg-rose-500 w-[84%] rounded-full"></div>
          </div>
       </div>

       <div className="mt-4 pt-3 border-t border-slate-100">
          <h5 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Powiązany raport</h5>
          <div className="flex items-start gap-2 group/link cursor-pointer">
             <FileText className="w-3.5 h-3.5 text-slate-400 mt-0.5" />
             <p className="text-[10px] font-bold text-slate-800 leading-snug group-hover/link:text-rose-700">
                Analiza porównawcza wyników leczenia w ośrodkach referencyjnych
             </p>
          </div>
       </div>
    </div>
  );
}

// VARIANT 6: "PROFILE CARD"
export function ProfileCardBento({ specialization, articles }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  
  return (
    <div className="flex flex-col h-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
       <ModuleHeader name={specialization.name} color={color} />
       
       <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-xl bg-slate-100 overflow-hidden shrink-0">
             <img src="https://source.unsplash.com/random/100x100?doctor,man" className="w-full h-full object-cover" />
          </div>
          <div>
             <span className="text-[8px] font-black uppercase tracking-widest text-rose-600 block mb-0.5">Nominacja</span>
             <h4 className="text-sm font-bold text-slate-900 leading-none mb-1">Prof. Jan Kowalski</h4>
             <p className="text-[9px] text-slate-500">Kierownik Kliniki Urologii UM</p>
          </div>
       </div>

       <p className="text-[10px] text-slate-600 leading-relaxed mb-4 italic border-l-2 border-slate-200 pl-2">
          "Nowe standardy leczenia to nie tylko technologia, ale przede wszystkim zmiana podejścia do pacjenta."
       </p>

       <button className="mt-auto w-full py-2 bg-slate-50 text-slate-600 text-[9px] font-black uppercase tracking-widest rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors">
          Zobacz Profil
       </button>
    </div>
  );
}

// VARIANT 7: "TIMELINE"
export function TimelineBento({ specialization, articles }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const list = articles.slice(0, 3);

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
       <ModuleHeader name={specialization.name} color={color} extra={<Calendar className="w-3.5 h-3.5 text-slate-400" />} />
       
       <div className="flex-1 flex flex-col justify-between py-1 relative">
          <div className="absolute left-[5px] top-2 bottom-2 w-px bg-slate-100"></div>
          
          {list.map((article, idx) => (
             <div key={idx} className="flex gap-3 relative group/item cursor-pointer">
                <div className="w-2.5 h-2.5 rounded-full bg-white border-2 border-slate-200 shrink-0 relative z-10 mt-1 group-hover/item:border-rose-500 transition-colors"></div>
                <div>
                   <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                      {idx === 0 ? "10 Lutego" : idx === 1 ? "15 Lutego" : "1 Marca"}
                   </span>
                   <h4 className="text-[10px] font-bold text-slate-900 leading-snug group-hover/item:text-rose-700 transition-colors">
                      {article.title}
                   </h4>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
}

// VARIANT 8: "GALLERY GRID"
export function GalleryGridBento({ specialization, articles }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const images = [0, 1, 2, 3];

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
       <ModuleHeader name={specialization.name} color={color} extra={<ImageIcon className="w-3.5 h-3.5 text-slate-400" />} />
       
       <div className="grid grid-cols-2 gap-2 mb-3">
          {images.map((i) => (
             <div key={i} className="aspect-square rounded-lg bg-slate-50 overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                <img src={`https://source.unsplash.com/random/100x100?medical,surgery,${i}`} className="w-full h-full object-cover" />
             </div>
          ))}
       </div>

       <div className="mt-auto flex items-center justify-between">
          <span className="text-[9px] font-bold text-slate-500">Galeria przypadków</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
       </div>
    </div>
  );
}

// VARIANT 9: "QUOTE BIG"
export function QuoteBigBento({ specialization, articles }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  
  return (
    <div className="flex flex-col h-full bg-rose-600 rounded-2xl p-5 shadow-md hover:shadow-lg transition-all group relative overflow-hidden">
       <div className="absolute top-0 right-0 p-4 opacity-10">
          <Quote className="w-20 h-20 text-white fill-current" />
       </div>
       
       <div className="flex items-center gap-2 mb-6 relative z-10">
          <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
          <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-white/90">{specialization.name}</h3>
       </div>

       <h3 className="text-xl font-black text-white leading-tight mb-4 relative z-10 font-serif">
          "Nie ma medycyny bez empatii."
       </h3>

       <div className="mt-auto relative z-10">
          <p className="text-[9px] font-bold text-white/80 uppercase tracking-widest">Temat Dnia</p>
          <div className="w-8 h-1 bg-white/30 rounded-full mt-2"></div>
       </div>
    </div>
  );
}

// VARIANT 10: "DOWNLOAD RESOURCE"
export function DownloadResourceBento({ specialization, articles }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  
  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all group text-white relative overflow-hidden">
       <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900"></div>
       
       <div className="relative z-10 flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
             <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
             <h3 className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-300">{specialization.name}</h3>
          </div>
          <Download className="w-4 h-4 text-rose-500" />
       </div>

       <div className="relative z-10 flex-1 flex flex-col justify-center">
          <div className="w-12 h-16 bg-white/10 border border-white/20 rounded-md mb-3 flex items-center justify-center mx-auto">
             <span className="text-[8px] font-black text-white/50">PDF</span>
          </div>
          <h4 className="text-sm font-bold text-center leading-snug mb-1">Wytyczne 2026</h4>
          <p className="text-[9px] text-slate-400 text-center">Standardy postępowania</p>
       </div>

       <button className="relative z-10 w-full py-2 bg-rose-600 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-rose-500 transition-colors mt-3">
          Pobierz
       </button>
    </div>
  );
}

// VARIANT 11: "LIVE FEED"
export function LiveFeedBento({ specialization, articles }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  const list = articles.slice(0, 3);

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
       <ModuleHeader name={specialization.name} color={color} extra={<div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse"></span><span className="text-[8px] font-black uppercase text-rose-600">Live</span></div>} />
       
       <div className="flex-1 bg-slate-50 rounded-xl p-3 flex flex-col gap-2 overflow-hidden">
          {list.map((article, idx) => (
             <div key={idx} className="bg-white p-2 rounded-lg border border-slate-100 shadow-sm">
                <p className="text-[9px] font-bold text-slate-800 leading-snug mb-1">
                   {article.title}
                </p>
                <span className="text-[8px] text-slate-400 block text-right">Teraz</span>
             </div>
          ))}
       </div>
    </div>
  );
}

// VARIANT 12: "EVENT CALENDAR"
export function EventCalendarBento({ specialization, articles }: BentoProps) {
  const color = `var(${specialization.colorVar})`;
  
  return (
    <div className="flex flex-col h-full bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
       <ModuleHeader name={specialization.name} color={color} />
       
       <div className="flex gap-3 mb-4 items-start">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex flex-col items-center justify-center shrink-0 border border-rose-100">
             <span className="text-[8px] font-bold uppercase">Luty</span>
             <span className="text-xl font-black leading-none">24</span>
          </div>
          <div>
             <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 block mb-0.5">Webinar</span>
             <h4 className="text-xs font-bold text-slate-900 leading-snug">
                Chirurgia małoinwazyjna - debata ekspertów
             </h4>
          </div>
       </div>

       <div className="mt-auto space-y-2">
          <div className="flex items-center gap-2 text-[9px] text-slate-600 font-medium">
             <Clock className="w-3 h-3 text-slate-400" /> 18:00 - 20:00
          </div>
          <button className="w-full py-1.5 border border-slate-200 rounded-lg text-[9px] font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-colors">
             Zapisz się
          </button>
       </div>
    </div>
  );
}