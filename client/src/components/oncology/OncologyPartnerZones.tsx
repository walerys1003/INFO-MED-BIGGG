import { ArrowRight, Info } from "lucide-react";

const partners = [
  {
    name: "ROCHE",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Hoffmann-La_Roche_logo.svg/2560px-Hoffmann-La_Roche_logo.svg.png",
    role: "Immunoterapia",
    color: "bg-blue-500"
  },
  {
    name: "ASTRAZENECA",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/AstraZeneca_logo_2017.svg/2560px-AstraZeneca_logo_2017.svg.png",
    role: "Rak Płuca",
    color: "bg-purple-500"
  },
  {
    name: "MSD",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/MSD_logo.svg/2560px-MSD_logo.svg.png",
    role: "Onkologia",
    color: "bg-teal-500"
  }
];

export function OncologyPartnerZones() {
  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-8">
           <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Partnerzy Strategiczni</h3>
           <a href="#" className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-slate-600 transition-colors">
              <Info className="w-3 h-3" /> Info
           </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {partners.map((partner) => (
            <div key={partner.name} className="group relative bg-slate-50 rounded-[20px] p-1 overflow-hidden hover:shadow-lg transition-all cursor-pointer">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent group-hover:via-[#C41E3A] transition-all"></div>
              
              <div className="bg-white rounded-[16px] p-6 h-full flex items-center justify-between border border-slate-100 group-hover:border-slate-200 transition-colors">
                 <div className="flex items-center gap-4">
                    <div className="h-10 w-24 flex items-center justify-center opacity-60 group-hover:opacity-100 transition-all grayscale group-hover:grayscale-0">
                       <img src={partner.logo} alt={partner.name} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div className="w-px h-8 bg-slate-100"></div>
                    <div>
                       <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-0.5">Strefa</span>
                       <span className="text-xs font-bold text-slate-900 block">{partner.role}</span>
                    </div>
                 </div>
                 <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-[#C41E3A] group-hover:text-white transition-all">
                    <ArrowRight className="w-4 h-4" />
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}