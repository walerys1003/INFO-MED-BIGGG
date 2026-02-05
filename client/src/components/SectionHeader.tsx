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
      <div className="flex items-center gap-3">
        {/* Simple colored bar */}
        <div className="w-1.5 h-8 bg-slate-900" style={{ backgroundColor: color }} />
        
        <div className="flex items-baseline gap-2">
          <span className="text-xl md:text-2xl font-black uppercase tracking-tight text-slate-900 leading-none">
            INFO MED
          </span>
          <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight font-sans leading-none opacity-80" style={{ color: color }}>
            {title}
          </h2>
        </div>
      </div>
      
      <a 
        href={href}
        className="hidden md:flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors bg-slate-50 px-3 py-1 rounded-full"
      >
        WSZYSTKIE <ArrowRight className="w-3 h-3" />
      </a>
    </div>
  );
}