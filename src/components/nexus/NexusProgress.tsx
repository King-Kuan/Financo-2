import * as React from "react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface NexusProgressProps extends React.ComponentProps<typeof Progress> {
  label?: string;
  showValue?: boolean;
}

export function NexusProgress({ label, showValue, value, className, ...props }: NexusProgressProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between">
          {label && <span className="text-xs font-medium text-slate-500">{label}</span>}
          {showValue && <span className="text-xs font-bold text-slate-900">{value}%</span>}
        </div>
      )}
      <Progress value={value} className="h-1.5 bg-slate-100" {...props} />
    </div>
  );
}
