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
    <div className={cn("flex items-end justify-between border-b mb-8 pb-4 relative", className)} style={{ borderColor: `color-mix(in srgb, ${color}, transparent 80%)` }}>
      {/* Decorative gradient underline */}
      <div className="absolute bottom-[-1px] left-0 h-[3px] w-12 rounded-full" style={{ backgroundColor: color }} />
      
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-6 rounded-sm shadow-sm" style={{ backgroundColor: color }} />
        <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[--color-text-primary] font-sans flex items-center gap-2">
          INFO MED <span style={{ color: color }} className="opacity-90">{title}</span>
        </h2>
      </div>
      
      <a 
        href={href}
        className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all text-xs font-bold uppercase tracking-wider text-[--color-text-secondary] hover:text-[--color-text-primary]"
      >
        wszystkie <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" style={{ color: color }} />
      </a>
    </div>
  );
}
