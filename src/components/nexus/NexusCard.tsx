import * as React from "react";
import { cn } from "@/lib/utils";

interface NexusCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export function NexusCard({ className, glass, ...props }: NexusCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white transition-all duration-300",
        glass && "bg-white/70 backdrop-blur-md border-white/40 shadow-xl",
        "hover:shadow-lg hover:border-slate-300",
        className
      )}
      {...props}
    />
  );
}
