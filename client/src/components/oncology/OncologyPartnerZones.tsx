import { Info, ArrowRight } from "lucide-react";

const partners = [
  {
    name: "ROCHE",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Hoffmann-La_Roche_logo.svg/2560px-Hoffmann-La_Roche_logo.svg.png",
    role: "Partner Strategiczny"
  },
  {
    name: "SANOFI",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Sanofi-Logo-2022.svg/2560px-Sanofi-Logo-2022.svg.png",
    role: "Partner Edukacyjny"
  },
  {
    name: "MSD",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/MSD_logo.svg/2560px-MSD_logo.svg.png",
    role: "Partner Naukowy"
  }
];

export function OncologyPartnerZones() {
  return (
    <section className="py-8 bg-[#FAFAFA] border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
           <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">PARTNERZY SERWISU ONKOLOGIA</h3>
           <a href="#" className="text-xs font-medium text-slate-400 hover:text-[#C41E3A] transition-colors flex items-center gap-1">
              <Info className="w-3 h-3" /> Informacja
           </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {partners.map((partner) => (
            <div key={partner.name} className="bg-white rounded-[16px] p-6 shadow-sm border border-slate-100 flex items-center justify-between group cursor-pointer hover:shadow-md transition-all">
               <div className="flex items-center gap-4">
                  <div className="h-8 w-24 flex items-center justify-start">
                     <img src={partner.logo} alt={partner.name} className="max-h-full max-w-full object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                  </div>
                  <div className="w-px h-8 bg-slate-100"></div>
                  <div>
                     <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-0.5">{partner.role}</span>
                  </div>
               </div>
               <button className="text-[11px] font-bold uppercase text-[#C41E3A] border border-[#C41E3A] px-3 py-1.5 rounded-lg hover:bg-[#C41E3A] hover:text-white transition-colors">
                  Strefa {partner.name}
               </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}