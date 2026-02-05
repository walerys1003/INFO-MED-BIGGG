import { ExternalLink, Info } from "lucide-react";

export function OncologyPersonalizedAds() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Ad Container */}
        <div className="relative bg-white border border-slate-200 rounded-[16px] p-8 md:p-12 shadow-sm hover:shadow-md transition-all overflow-hidden group">
           {/* "Sponsored" Label */}
           <div className="absolute top-0 right-0 bg-slate-100 text-slate-500 text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-bl-lg border-l border-b border-slate-200">
              Materiał Sponsorowany
           </div>

           <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Logo / Product Image */}
              <div className="w-full md:w-1/3 flex flex-col items-center justify-center border-r border-slate-100 pr-8">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/AstraZeneca_logo_2017.svg/2560px-AstraZeneca_logo_2017.svg.png" className="max-h-12 object-contain mb-6 grayscale group-hover:grayscale-0 transition-all" />
                 <div className="bg-slate-50 p-4 rounded-lg w-full text-center">
                    <span className="text-xl font-black text-slate-900 block">TAGRISSO</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest">(osimertinib)</span>
                 </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-2/3">
                 <h3 className="text-2xl font-bold text-slate-900 mb-3 leading-tight">
                    Przełomowe wyniki badania FLAURA2: Nowy standard w 1. linii leczenia EGFRm NSCLC
                 </h3>
                 <p className="text-slate-600 text-sm leading-relaxed mb-6 max-w-2xl">
                    Poznaj szczegółowe dane dotyczące czasu wolnego od progresji choroby (PFS) oraz profilu bezpieczeństwa terapii skojarzonej. Materiał zawiera analizę podgrup i wytyczne dawkowania.
                 </p>
                 
                 <div className="flex flex-wrap gap-4">
                    <button className="bg-[#1A1A1A] text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors flex items-center gap-2">
                       Charakterystyka Produktu <ExternalLink className="w-3 h-3" />
                    </button>
                    <button className="bg-white border border-slate-300 text-slate-700 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-colors flex items-center gap-2">
                       Badanie Kliniczne <ExternalLink className="w-3 h-3" />
                    </button>
                 </div>
              </div>
           </div>

           {/* Disclaimer */}
           <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400">
              <span className="uppercase tracking-widest">Materiał przeznaczony wyłącznie dla profesjonalistów medycznych</span>
              <span>PL/TAG/0024/2026 • Data przygotowania: Luty 2026</span>
           </div>
        </div>

      </div>
    </section>
  );
}