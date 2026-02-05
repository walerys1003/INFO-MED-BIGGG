import { ArrowRight, Download, ZoomIn, Share2 } from "lucide-react";

const infographics = [
  { id: 1, title: "Algorytm leczenia czerniaka", type: "Schemat", image: "https://source.unsplash.com/random/400x600?chart" },
  { id: 2, title: "Ścieżka pacjenta w raku płuca", type: "Flowchart", image: "https://source.unsplash.com/random/400x600?medical" },
  { id: 3, title: "Objawy niepożądane immunoterapii", type: "Tabela", image: "https://source.unsplash.com/random/400x600?table" },
  { id: 4, title: "Klasyfikacja TNM 2026", type: "Wykres", image: "https://source.unsplash.com/random/400x600?anatomy" },
  { id: 5, title: "Markery nowotworowe", type: "Lista", image: "https://source.unsplash.com/random/400x600?dna" },
];

export function OncologyInfographics() {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Visual Science</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">Infografiki i Algorytmy</h2>
          </div>
          <button className="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-[#C41E3A] flex items-center gap-2 transition-colors">
             Zobacz galerię <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {/* Featured Large Item */}
           <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 flex flex-col md:flex-row gap-6 shadow-lg hover:shadow-xl transition-all group">
              <div className="md:w-1/2 bg-slate-100 rounded-2xl overflow-hidden relative">
                 <img src={infographics[0].image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                    <button className="p-3 bg-white rounded-full shadow-lg text-slate-900"><ZoomIn className="w-5 h-5" /></button>
                 </div>
              </div>
              <div className="md:w-1/2 flex flex-col justify-center">
                 <span className="text-[10px] font-bold uppercase tracking-widest text-[#C41E3A] mb-2">{infographics[0].type}</span>
                 <h3 className="text-2xl font-black text-slate-900 leading-tight mb-4">{infographics[0].title}</h3>
                 <p className="text-sm text-slate-500 mb-6">
                    Zaktualizowany schemat postępowania diagnostyczno-terapeutycznego wg wytycznych ESMO 2026.
                 </p>
                 <div className="mt-auto flex gap-3">
                    <button className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#C41E3A] transition-colors flex items-center justify-center gap-2">
                       <Download className="w-3 h-3" /> PDF
                    </button>
                    <button className="px-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                       <Share2 className="w-4 h-4 text-slate-500" />
                    </button>
                 </div>
              </div>
           </div>

           {/* Smaller Items */}
           {infographics.slice(1, 3).map((item) => (
              <div key={item.id} className="bg-white rounded-3xl border border-slate-200 p-4 hover:shadow-lg transition-all group cursor-pointer flex flex-col">
                 <div className="aspect-[3/4] bg-slate-100 rounded-2xl overflow-hidden mb-4 relative">
                    <img src={item.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all" />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider shadow-sm">
                       {item.type}
                    </span>
                 </div>
                 <h4 className="text-sm font-bold text-slate-900 leading-snug mb-1 group-hover:text-[#C41E3A] transition-colors">
                    {item.title}
                 </h4>
              </div>
           ))}
        </div>
      </div>
    </section>
  );
}