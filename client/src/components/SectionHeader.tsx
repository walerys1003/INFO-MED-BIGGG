import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  colorVar: string;
  className?: string;
  href?: string;
}

export function SectionHeader({ title, colorVar, className, href = "#" }: SectionHeaderProps) {
  const color = `var(${colorVar})`;
  
  return (
    <div className={cn("flex items-end justify-between mb-8 relative group", className)}>
      <div className="flex items-center gap-4">
        {/* Modern decorative vertical pill */}
        <div className="w-1.5 h-10 rounded-full bg-slate-900" />
        
        <div className="flex flex-col leading-none">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-0.5 ml-0.5">
            INFO MED
          </span>
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-[--color-text-primary] font-sans flex items-center gap-2">
            <span style={{ color: color }} className="relative">
              {title}
              {/* Abstract underline decoration */}
              <svg className="absolute -bottom-2 left-0 w-full h-2 opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" fill="none" stroke={color} strokeWidth="2" />
              </svg>
            </span>
          </h2>
        </div>
      </div>
      
      <a 
        href={href}
        className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all text-[10px] font-black uppercase tracking-widest text-[--color-text-tertiary] hover:text-[--color-text-primary] group-hover:-translate-x-1"
      >
        WSZYSTKIE <div className="w-5 h-5 rounded-full flex items-center justify-center bg-slate-50 border border-slate-100"><ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" style={{ color: color }} /></div>
      </a>
    </div>
  );
}