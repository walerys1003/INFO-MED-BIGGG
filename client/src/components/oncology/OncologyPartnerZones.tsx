import { ArrowRight, Play, FileText, Video, Mic, Calendar } from "lucide-react";

const partners = [
  {
    name: "ROCHE",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Hoffmann-La_Roche_logo.svg/2560px-Hoffmann-La_Roche_logo.svg.png",
    stats: { total: 23, video: 12, webinars: 5 },
    color: "bg-blue-600"
  },
  {
    name: "SANOFI",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Sanofi-Logo-2022.svg/2560px-Sanofi-Logo-2022.svg.png",
    stats: { total: 18, video: 8, webinars: 4 },
    color: "bg-purple-600"
  },
  {
    name: "MSD",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/MSD_logo.svg/2560px-MSD_logo.svg.png",
    stats: { total: 31, video: 15, webinars: 8 },
    color: "bg-teal-600"
  }
];

export function OncologyPartnerZones() {
  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <span className="text-[#C41E3A] font-bold uppercase tracking-widest text-xs mb-2 block">Edukacja i Nauka</span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900">Strefy Partnerów Onkologii</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {partners.map((partner) => (
            <div key={partner.name} className="bg-slate-50 rounded-3xl p-8 border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer flex flex-col items-center text-center relative overflow-hidden">
              <div className={`absolute top-0 w-full h-1 ${partner.color}`}></div>
              
              <div className="h-16 flex items-center justify-center mb-8 w-full">
                <img src={partner.logo} alt={partner.name} className="max-h-full max-w-[140px] object-contain grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>

              <div className="space-y-4 w-full mb-8">
                <div className="flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-2"><FileText className="w-4 h-4" /> Materiały</span>
                  <span className="text-sm font-black text-slate-900">{partner.stats.total}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-2"><Video className="w-4 h-4" /> Video</span>
                  <span className="text-sm font-black text-slate-900">{partner.stats.video}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-2"><Calendar className="w-4 h-4" /> Webinary</span>
                  <span className="text-sm font-black text-slate-900">{partner.stats.webinars}</span>
                </div>
              </div>

              <button className="mt-auto bg-slate-900 text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#C41E3A] transition-colors flex items-center gap-2 w-full justify-center group-hover:shadow-lg">
                Wejdź do Strefy <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}