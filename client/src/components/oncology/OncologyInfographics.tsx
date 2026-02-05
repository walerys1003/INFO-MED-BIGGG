import { ArrowRight, Download, ZoomIn, Share2, Layout } from "lucide-react";

export function OncologyInfographics() {
  return (
    <section className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2 className="text-3xl font-bold text-slate-900 uppercase tracking-tight mb-12">Infografiki & Wizualizacje</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
           
           {/* Left: Featured Infographic */}
           <div className="bg-slate-50 border border-slate-200 p-8 rounded-[24px]">
              <div className="flex justify-between items-start mb-6">
                 <div>
                    <span className="bg-[#C41E3A] text-white px-2 py-1 text-[10px] font-bold uppercase tracking-widest mb-2 inline-block rounded">Featured</span>
                    <h3 className="text-xl font-bold text-slate-900">Mechanizm działania ADC</h3>
                 </div>
                 <div className="flex gap-2">
                    <button className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 text-slate-600"><ZoomIn className="w-4 h-4" /></button>
                 </div>
              </div>
              
              <div className="aspect-[4/3] bg-white border border-slate-100 rounded-[16px] mb-6 overflow-hidden relative group cursor-pointer shadow-sm">
                 <img src="https://source.unsplash.com/random/800x600?science,diagram" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <button className="bg-[#1A1A1A] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" /> Pobierz PNG
                 </button>
                 <button className="bg-white border border-slate-200 text-slate-700 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" /> Pobierz PDF
                 </button>
              </div>
           </div>

           {/* Right: Treatment Algorithms */}
           <div>
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                 <Layout className="w-5 h-5 text-[#C41E3A]" /> Algorytmy Leczenia 2026
              </h3>
              
              <div className="space-y-4">
                 {[
                    { title: "Rak płuca (NSCLC) - 1. linia", date: "Aktualizacja: Sty 2026" },
                    { title: "Rak piersi HR+ HER2-", date: "Aktualizacja: Gru 2025" },
                    { title: "Czerniak zaawansowany", date: "Aktualizacja: Lut 2026" },
                    { title: "Rak pęcherza moczowego", date: "Aktualizacja: Lis 2025" }
                 ].map((algo, i) => (
                    <div key={i} className="group bg-white border border-slate-200 p-4 rounded-[16px] hover:border-[#C41E3A] hover:shadow-md cursor-pointer transition-all flex gap-4 items-center">
                       <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden shrink-0 border border-slate-100">
                          <img src={`https://source.unsplash.com/random/100x100?chart,${i}`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                       </div>
                       <div className="flex-1">
                          <h4 className="font-bold text-slate-900 text-sm group-hover:text-[#C41E3A] transition-colors">{algo.title}</h4>
                          <span className="text-[10px] text-slate-400 uppercase font-medium">{algo.date}</span>
                       </div>
                       <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-[#C41E3A] group-hover:text-white transition-all">
                          <ArrowRight className="w-4 h-4" />
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Gallery Scroll */}
        <div>
           <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Więcej Infografik</h3>
           <div className="flex gap-4 overflow-x-auto pb-4 snap-x no-scrollbar">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                 <div key={i} className="min-w-[200px] snap-center group cursor-pointer">
                    <div className="aspect-[3/4] rounded-[12px] overflow-hidden relative mb-2 border border-slate-200">
                       <img src={`https://source.unsplash.com/random/300x400?infographic,${i}`} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 line-clamp-1 group-hover:text-[#C41E3A] transition-colors">
                       Statystyki zachorowań 2025
                    </h4>
                 </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
}