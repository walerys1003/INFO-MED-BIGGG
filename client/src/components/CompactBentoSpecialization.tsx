import { ArrowRight, Play, FileText, TrendingUp, Calendar, MessageSquare, ChevronRight, Clock, Activity, Quote } from "lucide-react";
import { Specialization, Article } from "@/lib/data";

interface BentoProps {
  specialization: Specialization;
  articles: Article[];
  heroImage: string;
}

// VARIANT 1: "EDITORIAL CLASSIC" - Clean, white, newspaper style
// Used for: INFEKCJOLOGIA, UROLOGIA, LARYNGOLOGIA (Raport style)
export function EditorialClassicBento({ specialization, articles, heroImage }: BentoProps) {
  const mainArticle = articles[0] || { title: "Raport Specjalny 2026", excerpt: "Brak danych..." };
  // Fallback list if articles are missing
  const listArticles = articles.length > 1 ? articles.slice(1, 4) : [
    { title: "Otwarcie poradni genetycznej NZOZ Genomed w Lublinie" },
    { title: "Nowy sprzęt szpitala wojewódzkiego: Inwestycja 20mln PLN" },
    { title: "Zbudowano robota z DNA niszczącego komórki nowotworowe" }
  ];

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl border border-slate-100 p-5 shadow-sm hover:shadow-lg transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-50">
         <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: `var(${specialization.colorVar})` }}></span>
         <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">{specialization.name}</h3>
         <span className="ml-auto text-[8px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-full">Raport</span>
      </div>

      {/* Main Story */}
      <div className="mb-5 group-hover:opacity-95 transition-opacity cursor-pointer">
         <div className="aspect-[3/2] w-full overflow-hidden mb-4 relative rounded-xl shadow-sm">
            <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur text-slate-900 text-[8px] font-black px-2 py-1 uppercase tracking-widest rounded-md shadow-sm border border-white/50">
               Raport 2026
            </div>
         </div>
         <h4 className="text-sm font-bold text-slate-900 leading-snug mb-2 group-hover:text-[--color-brand-primary] transition-colors line-clamp-2">
            {mainArticle.title}
         </h4>
         <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed opacity-80">
            {mainArticle.excerpt}
         </p>
      </div>

      {/* Clean List */}
      <div className="mt-auto space-y-3 pt-4 border-t border-slate-50">
         {listArticles.map((article: any, idx) => (
            <div key={idx} className="flex items-start gap-2.5 group/item cursor-pointer">
               <span className="text-[10px] text-slate-300 font-bold mt-0.5 group-hover/item:text-[--color-brand-primary] transition-colors">›</span>
               <h5 className="text-[10px] font-medium text-slate-600 leading-snug group-hover/item:text-slate-900 transition-colors line-clamp-2">
                  {article.title}
               </h5>
            </div>
         ))}
      </div>
    </div>
  );
}

// VARIANT 2: "NEWS WIRE" - Dense text list with timestamps
// Used for: HEMATOLOGIA, GINEKOLOGIA, ORTOPEDIA (24h/Pilne style)
export function NewsWireBento({ specialization, articles }: BentoProps) {
  // Use user provided list items if available, else fallback
  const list = articles.length > 0 ? articles.slice(0, 5) : [
    { title: "Przełom w terapii: Nowe leki refundowane od lipca", date: "14:30", isBreaking: true },
    { title: "Otwarcie poradni genetycznej NZOZ Genomed w Lublinie", date: "12:15" },
    { title: "Nowy sprzęt szpitala wojewódzkiego: Inwestycja 20mln PLN", date: "Wczoraj" },
    { title: "Zbudowano robota z DNA niszczącego komórki nowotworowe", date: "Wczoraj" },
    { title: "Etyka w medycynie przyszłości: Gdzie stawiamy granicę?", date: "Wczoraj" }
  ];

  const color = `var(${specialization.colorVar})`;

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl border border-slate-100 p-5 shadow-sm hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
      {/* Accent Top Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent opacity-50"></div>
      
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-50">
         <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
         <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">{specialization.name}</h3>
         <div className="ml-auto flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">24h</span>
         </div>
      </div>

      <div className="flex flex-col gap-1">
         {list.map((article: any, idx) => (
            <div key={idx} className="py-3 border-b border-slate-50 last:border-0 group/item cursor-pointer hover:bg-slate-50/80 -mx-3 px-3 rounded-xl transition-all">
               <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                     <Clock className="w-2.5 h-2.5" />
                     {article.date || (idx === 0 ? "14:30" : idx === 1 ? "12:15" : "Wczoraj")}
                  </span>
                  {(article.isBreaking || idx === 0) && (
                     <span className="text-[7px] font-black text-white bg-rose-600 px-1.5 py-0.5 rounded-sm uppercase tracking-wider shadow-sm shadow-rose-200">Pilne</span>
                  )}
               </div>
               <h4 className="text-[11px] font-bold text-slate-900 leading-snug group-hover/item:text-[--color-brand-primary] transition-colors line-clamp-2">
                  {article.title}
               </h4>
            </div>
         ))}
      </div>

      <button className="mt-auto pt-4 text-left text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-[--color-brand-primary] transition-colors flex items-center gap-1 group/btn border-t border-slate-50">
         Pełny serwis <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}

// VARIANT 3: "MEDIA LIGHT" - Video/Image focus, light theme
// Used for: NEFROLOGIA, ALERGOLOGIA
export function MediaLightBento({ specialization, articles, heroImage }: BentoProps) {
  const mainArticle = articles[0] || { title: "Nowe terapie 2026", excerpt: "..." };
  const subList = articles.slice(1, 3); // Fallback usually empty if not provided, check length
  // Fallback list
  const displayList = subList.length > 0 ? subList : [
    { title: "Otwarcie poradni genetycznej NZOZ Genomed w Lublinie" },
    { title: "Nowy sprzęt szpitala wojewódzkiego: Inwestycja 20mln PLN" }
  ];

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl border border-slate-100 p-5 shadow-sm hover:shadow-lg transition-all duration-300 group">
       <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-50">
         <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: `var(${specialization.colorVar})` }}></span>
         <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">{specialization.name}</h3>
      </div>
       
       <div className="relative aspect-[16/9] w-full overflow-hidden mb-4 group/img cursor-pointer rounded-xl shadow-sm">
          <img src={heroImage} className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105" />
          <div className="absolute inset-0 bg-black/5 group-hover/img:bg-transparent transition-colors"></div>
          <div className="absolute bottom-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg group-hover/img:scale-110 transition-transform">
             <Play className="w-3.5 h-3.5 text-slate-900 fill-current ml-0.5" />
          </div>
       </div>

       <div className="mb-4">
          <h4 className="text-sm font-bold text-slate-900 leading-snug mb-2 group-hover:text-[--color-brand-primary] transition-colors line-clamp-2">
             {mainArticle.title}
          </h4>
          {mainArticle.excerpt && (
            <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed opacity-80">
                {mainArticle.excerpt}
            </p>
          )}
       </div>

       <div className="mt-auto space-y-2.5 pt-3 border-t border-slate-50">
          {displayList.map((article: any, idx) => (
             <div key={idx} className="flex items-center gap-3 group/row cursor-pointer py-1">
                <div className="w-10 h-8 bg-slate-100 rounded-md overflow-hidden shrink-0 grayscale group-hover/row:grayscale-0 transition-all shadow-sm">
                   <img src={`https://source.unsplash.com/random/100x100?medical,${idx}`} className="w-full h-full object-cover" />
                </div>
                <p className="text-[10px] font-bold text-slate-600 leading-tight line-clamp-2 group-hover/row:text-slate-900">
                   {article.title}
                </p>
             </div>
          ))}
       </div>
    </div>
  );
}

// VARIANT 4: "OPINION COLUMN" - Clean typography focus
// Used for: ANESTEZJOLOGIA, OFTALMOLOGIA (Analiza Eksperta style)
export function OpinionColumnBento({ specialization, articles, heroImage }: BentoProps) {
  const mainArticle = articles[0] || { title: "Przełom w terapii", author: { name: "Ekspert", title: "Specjalista" } };
  // Fallback list
  const list = articles.length > 1 ? articles.slice(1, 4) : [
    { 
      title: "Otwarcie poradni genetycznej NZOZ Genomed w Lublinie",
      date: "Wczoraj, 18:30",
      image: "https://source.unsplash.com/random/100x100?hospital",
      excerpt: "Nowoczesna placówka oferuje pełen zakres badań genetycznych."
    },
    { 
      title: "Nowy sprzęt szpitala wojewódzkiego: Inwestycja 20mln PLN",
      date: "Wczoraj",
      image: "https://source.unsplash.com/random/100x100?medical-device",
      excerpt: "Szpital zakupił najnowszy rezonans magnetyczny 3T."
    },
    { 
      title: "Zbudowano robota z DNA niszczącego komórki nowotworowe",
      date: "Wczoraj",
      image: "https://source.unsplash.com/random/100x100?dna",
      excerpt: "Przełom w nanotechnologii medycznej."
    }
  ];

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl border border-slate-100 p-5 shadow-sm hover:shadow-lg transition-all duration-300 group">
       <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-50">
         <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: `var(${specialization.colorVar})` }}></span>
         <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">{specialization.name}</h3>
      </div>

       <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 mb-5 cursor-pointer hover:bg-slate-100 hover:shadow-inner transition-all relative overflow-hidden group/quote">
          <Quote className="absolute top-2 right-2 w-8 h-8 text-slate-200 group-hover/quote:text-slate-300 transition-colors" />
          <span className="text-[8px] font-black uppercase tracking-widest text-[--color-brand-primary] mb-2 block">Analiza Eksperta</span>
          <h4 className="text-xs font-bold text-slate-900 leading-relaxed mb-4 font-serif relative z-10 italic">
             "{mainArticle.title}"
          </h4>
          <div className="flex items-center gap-3 relative z-10">
             <div className="w-8 h-8 rounded-full bg-white border border-slate-200 overflow-hidden shadow-sm">
                <img src={mainArticle.author?.avatar || "https://source.unsplash.com/random/100x100?doctor"} className="w-full h-full object-cover" />
             </div>
             <div>
                <span className="text-[9px] font-bold text-slate-900 block">{mainArticle.author?.name || "Dr Ekspert"}</span>
                <span className="text-[8px] text-slate-500 font-medium block">{mainArticle.author?.title || specialization.name}</span>
             </div>
          </div>
       </div>

       <div className="flex flex-col gap-3 mt-auto">
          {list.map((article: any, idx) => (
             <div key={idx} className="group/item cursor-pointer border-b border-slate-50 pb-2.5 last:border-0 last:pb-0 flex gap-3">
                {/* Image for list item */}
                <div className="w-16 h-12 shrink-0 rounded-lg bg-slate-100 overflow-hidden relative">
                   <img 
                      src={article.image || `https://source.unsplash.com/random/100x100?medical,${idx}`} 
                      className="w-full h-full object-cover group-hover/item:scale-105 transition-transform" 
                   />
                </div>
                
                <div className="flex flex-col justify-center">
                   <h5 className="text-[10px] font-bold text-slate-700 leading-snug group-hover/item:text-slate-900 transition-colors mb-0.5 line-clamp-2">
                      {article.title}
                   </h5>
                   <p className="text-[9px] text-slate-500 line-clamp-1 mb-1 hidden sm:block opacity-80 leading-tight">
                      {article.excerpt || "Kliknij aby przeczytać więcej..."}
                   </p>
                   <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">
                      {article.date || (idx === 0 ? "2h temu" : "1d temu")}
                   </span>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
}