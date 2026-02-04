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
    <div className={cn("flex items-center justify-between border-b-2 mb-6 pb-2", className)} style={{ borderColor: color }}>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 md:w-4 md:h-4" style={{ backgroundColor: color }} />
        <h2 className="text-lg md:text-xl font-black uppercase tracking-wider text-[--color-text-primary] font-sans">
          INFO MED <span style={{ color: color }}>{title}</span>
        </h2>
      </div>
      
      <a 
        href={href}
        className="text-xs font-bold uppercase tracking-wide flex items-center gap-1 hover:underline transition-all"
        style={{ color: color }}
      >
        wszystkie <ArrowRight className="w-3 h-3" />
      </a>
    </div>
  );
}
