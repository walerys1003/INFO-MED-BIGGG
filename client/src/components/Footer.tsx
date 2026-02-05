import { ArrowRight, Mail, Phone, MapPin, FileText, Play, Mic, BarChart, Users, Brain } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white pt-20 pb-10 border-t border-slate-800 font-sans">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Top: Quick Nav Icons (Brief 16) */}
        <div className="flex justify-center flex-wrap gap-8 md:gap-16 mb-16 border-b border-slate-800 pb-12">
           {[
              { label: 'Artykuły', icon: FileText },
              { label: 'Video', icon: Play },
              { label: 'Podcast', icon: Mic },
              { label: 'Infografiki', icon: BarChart },
              { label: 'Eksperci', icon: Users },
              { label: 'Case Study', icon: Brain }
           ].map((item, i) => (
              <a key={i} href="#" className="flex flex-col items-center gap-3 group opacity-60 hover:opacity-100 transition-opacity">
                 <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#C41E3A] transition-colors border border-white/5 group-hover:border-[#C41E3A]">
                    <item.icon className="w-5 h-5 text-white" />
                 </div>
                 <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
              </a>
           ))}
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
           
           {/* Brand */}
           <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                 <div className="bg-[#C41E3A] text-white px-2 py-1 rounded font-bold text-xl">TVM</div>
                 <span className="font-bold text-xl">24</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                 Najnowocześniejszy portal medyczny dla lekarzy i farmaceutów. Rzetelna wiedza, aktualne wytyczne i opinie ekspertów.
              </p>
           </div>

           {/* Specjalizacje */}
           <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-slate-300 border-b border-slate-800 pb-2 w-fit">Specjalizacje</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                 <li><a href="#" className="hover:text-[#C41E3A] transition-colors">Onkologia</a></li>
                 <li><a href="#" className="hover:text-[#C41E3A] transition-colors">Kardiologia</a></li>
                 <li><a href="#" className="hover:text-[#C41E3A] transition-colors">Neurologia</a></li>
                 <li><a href="#" className="hover:text-[#C41E3A] transition-colors">Diabetologia</a></li>
                 <li><a href="#" className="hover:text-[#C41E3A] transition-colors">Dermatologia</a></li>
              </ul>
           </div>

           {/* Dla Lekarzy */}
           <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-slate-300 border-b border-slate-800 pb-2 w-fit">Dla Lekarzy</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                 <li><a href="#" className="hover:text-[#C41E3A] transition-colors">Kalendarium konferencji</a></li>
                 <li><a href="#" className="hover:text-[#C41E3A] transition-colors">Baza leków</a></li>
                 <li><a href="#" className="hover:text-[#C41E3A] transition-colors">Kalkulatory medyczne</a></li>
                 <li><a href="#" className="hover:text-[#C41E3A] transition-colors">Webinary</a></li>
                 <li><a href="#" className="hover:text-[#C41E3A] transition-colors">Praca</a></li>
              </ul>
           </div>

           {/* Kontakt */}
           <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-slate-300 border-b border-slate-800 pb-2 w-fit">Kontakt</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                 <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 mt-1 text-[#C41E3A]" />
                    <span>ul. Prosta 12<br/>00-850 Warszawa</span>
                 </li>
                 <li className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#C41E3A]" />
                    <a href="mailto:kontakt@tvm24.pl" className="hover:text-white">kontakt@tvm24.pl</a>
                 </li>
                 <li className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#C41E3A]" />
                    <a href="tel:+48221234567" className="hover:text-white">+48 22 123 45 67</a>
                 </li>
              </ul>
           </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
           <p>© 2026 TVM24 Group. Wszelkie prawa zastrzeżone.</p>
           <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Regulamin</a>
              <a href="#" className="hover:text-white">Polityka Prywatności</a>
              <a href="#" className="hover:text-white">Reklama</a>
           </div>
        </div>

      </div>
    </footer>
  );
}