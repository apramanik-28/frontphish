import { ReactNode } from "react";
import { cn } from "./ui/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative group",
        className
      )}
    >
      {hover && (
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-0 group-hover:opacity-25 transition-opacity duration-300" />
      )}
      <div className="relative bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl hover:border-blue-500/40 transition-all">
        {children}
      </div>
    </div>
  );
}
