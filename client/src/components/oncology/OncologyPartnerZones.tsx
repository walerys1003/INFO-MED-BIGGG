import { ArrowRight, Info } from "lucide-react";

const partners = [
  {
    name: "ROCHE",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Hoffmann-La_Roche_logo.svg/2560px-Hoffmann-La_Roche_logo.svg.png",
    role: "Partner Strategiczny: Immunoterapia",
    link: "#"
  },
  {
    name: "ASTRAZENECA",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/AstraZeneca_logo_2017.svg/2560px-AstraZeneca_logo_2017.svg.png",
    role: "Partner Edukacyjny: Rak Płuca",
    link: "#"
  },
  {
    name: "MSD",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/MSD_logo.svg/2560px-MSD_logo.svg.png",
    role: "Partner Naukowy: Onkologia",
    link: "#"
  }
];

export function OncologyPartnerZones() {
  return (
    <section className="py-12 bg-white border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-8">
           <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Partnerzy Strategiczni</h3>
           <a href="#" className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-slate-600 transition-colors">
              <Info className="w-3 h-3" /> Informacja o partnerstwie
           </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {partners.map((partner) => (
            <div key={partner.name} className="group border border-slate-200 bg-slate-50/50 hover:bg-white p-6 rounded-none transition-all hover:shadow-md cursor-pointer flex flex-col items-center text-center">
              <div className="h-12 flex items-center justify-center mb-4 w-full opacity-60 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 duration-500">
                <img src={partner.logo} alt={partner.name} className="max-h-full max-w-[120px] object-contain" />
              </div>
              
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 block group-hover:text-slate-600">
                {partner.role}
              </span>

              <button className="mt-auto text-[#C41E3A] text-xs font-bold uppercase tracking-widest hover:underline flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                Strefa {partner.name} <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}