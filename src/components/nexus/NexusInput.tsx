import * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface NexusInputProps extends React.ComponentProps<typeof Input> {
  focused?: boolean;
}

export function NexusInput({ className, ...props }: NexusInputProps) {
  return (
    <Input
      className={cn(
        "rounded-xl border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white transition-all h-11",
        className
      )}
      {...props}
    />
  );
}
