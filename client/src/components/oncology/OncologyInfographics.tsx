import { ArrowRight, Download, ZoomIn, Share2, Layout } from "lucide-react";

const infographics = [
  { id: 1, title: "Algorytm leczenia czerniaka", type: "Schemat", image: "https://source.unsplash.com/random/400x600?chart" },
  { id: 2, title: "Ścieżka pacjenta w raku płuca", type: "Flowchart", image: "https://source.unsplash.com/random/400x600?medical" },
  { id: 3, title: "Objawy niepożądane immunoterapii", type: "Tabela", image: "https://source.unsplash.com/random/400x600?table" },
  { id: 4, title: "Klasyfikacja TNM 2026", type: "Wykres", image: "https://source.unsplash.com/random/400x600?anatomy" },
  { id: 5, title: "Markery nowotworowe", type: "Lista", image: "https://source.unsplash.com/random/400x600?dna" },
];

export function OncologyInfographics() {
  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Visual Science</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">Infografiki i Algorytmy</h2>
          </div>
          <button className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-[#C41E3A] flex items-center gap-2 transition-colors">
             Pełna galeria <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* Featured Interactive Item */}
           <div className="lg:col-span-4 bg-slate-900 text-white p-8 flex flex-col justify-between h-full min-h-[400px]">
              <div>
                 <span className="bg-[#C41E3A] text-white px-2 py-1 text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">Interaktywny Algorytm</span>
                 <h3 className="text-2xl font-bold mb-4 leading-tight">NSCLC: Ścieżka diagnostyczna 2026</h3>
                 <p className="text-sm text-slate-300 mb-6">
                    Klikalny schemat decyzyjny oparty na wytycznych NCCN/ESMO. Sprawdź kolejne kroki w zależności od wyniku badań molekularnych.
                 </p>
              </div>
              
              <div className="relative aspect-square bg-white/5 border border-white/10 mb-6 flex items-center justify-center overflow-hidden group cursor-pointer">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-20"></div>
                  <Layout className="w-16 h-16 text-slate-500 group-hover:text-[#C41E3A] transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                     <span className="text-xs font-bold uppercase tracking-widest border border-white px-4 py-2 hover:bg-white hover:text-black transition-colors">Uruchom</span>
                  </div>
              </div>

              <button className="w-full bg-white text-black py-3 text-xs font-bold uppercase tracking-widest hover:bg-slate-200 transition-colors">
                 Pobierz PDF
              </button>
           </div>

           {/* Gallery Grid/Scroll */}
           <div className="lg:col-span-8">
              <div className="flex gap-4 overflow-x-auto pb-4 snap-x no-scrollbar">
                 {infographics.map((item) => (
                    <div key={item.id} className="min-w-[280px] snap-center bg-slate-50 border border-slate-200 group cursor-pointer hover:shadow-lg transition-all">
                       <div className="aspect-[3/4] relative overflow-hidden bg-white">
                          <img src={item.image} className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute top-3 left-3">
                             <span className="bg-white/90 text-slate-900 px-2 py-1 text-[9px] font-bold uppercase tracking-widest shadow-sm">
                                {item.type}
                             </span>
                          </div>
                          <div className="absolute bottom-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                             <button className="bg-[#C41E3A] text-white p-2 shadow-lg hover:bg-[#8B0000]"><Download className="w-4 h-4" /></button>
                          </div>
                       </div>
                       <div className="p-4">
                          <h4 className="text-sm font-bold text-slate-900 leading-tight group-hover:text-[#C41E3A] transition-colors">
                             {item.title}
                          </h4>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}