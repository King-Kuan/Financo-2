import * as React from "react";
import { cn } from "@/lib/utils";

interface NexusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
}

export function NexusBadge({ variant = 'primary', className, ...props }: NexusBadgeProps) {
  const variants = {
    primary: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    secondary: 'bg-slate-50 text-slate-700 border-slate-100',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    warning: 'bg-orange-50 text-orange-700 border-orange-100',
    error: 'bg-red-50 text-red-700 border-red-100',
  };

  return (
    <span
      className={cn(
        "px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
