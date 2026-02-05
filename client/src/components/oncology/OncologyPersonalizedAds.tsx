import { ExternalLink } from "lucide-react";

export function OncologyPersonalizedAds() {
  return (
    <section className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 border border-slate-200 px-2 py-0.5 bg-white">
            Materiał Sponsorowany
          </span>
          <span className="text-[9px] text-slate-400 uppercase">
             Materiał przeznaczony wyłącznie dla lekarzy
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {/* Ad 1 */}
           <div className="bg-white border border-slate-200 p-6 flex flex-col items-start hover:shadow-lg transition-all cursor-pointer group">
              <div className="h-8 mb-4">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Hoffmann-La_Roche_logo.svg/2560px-Hoffmann-La_Roche_logo.svg.png" className="h-full object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
              </div>
              <h4 className="font-bold text-slate-900 leading-tight mb-2">
                 Nowe wskazania refundacyjne dla atezolizumabu w 2026 roku
              </h4>
              <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                 Zobacz pełną listę wskazań w niedrobnokomórkowym raku płuca oraz raku urotelialnym.
              </p>
              <div className="mt-auto pt-4 border-t border-slate-100 w-full flex justify-between items-center">
                 <span className="text-[10px] font-bold uppercase text-[#C41E3A]">Sprawdź ChPL</span>
                 <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#C41E3A]" />
              </div>
           </div>

           {/* Ad 2 */}
           <div className="bg-white border border-slate-200 p-6 flex flex-col items-start hover:shadow-lg transition-all cursor-pointer group">
              <div className="h-8 mb-4">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/AstraZeneca_logo_2017.svg/2560px-AstraZeneca_logo_2017.svg.png" className="h-full object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
              </div>
              <h4 className="font-bold text-slate-900 leading-tight mb-2">
                 Webinar: Postępy w leczeniu raka jajnika
              </h4>
              <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                 Dołącz do spotkania z ekspertami. Omawiamy wyniki badania PAOLA-1 i SOLO-1.
              </p>
              <div className="mt-auto pt-4 border-t border-slate-100 w-full flex justify-between items-center">
                 <span className="text-[10px] font-bold uppercase text-[#C41E3A]">Zarejestruj się</span>
                 <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#C41E3A]" />
              </div>
           </div>

           {/* Ad 3 */}
           <div className="bg-white border border-slate-200 p-6 flex flex-col items-start hover:shadow-lg transition-all cursor-pointer group">
              <div className="h-8 mb-4">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/MSD_logo.svg/2560px-MSD_logo.svg.png" className="h-full object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
              </div>
              <h4 className="font-bold text-slate-900 leading-tight mb-2">
                 Keytruda: 5-letnie obserwacje w czerniaku
              </h4>
              <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                 Analiza długoterminowych wyników przeżycia całkowitego (OS) u pacjentów z zaawansowanym czerniakiem.
              </p>
              <div className="mt-auto pt-4 border-t border-slate-100 w-full flex justify-between items-center">
                 <span className="text-[10px] font-bold uppercase text-[#C41E3A]">Czytaj raport</span>
                 <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#C41E3A]" />
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}