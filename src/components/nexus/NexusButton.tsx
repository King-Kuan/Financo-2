import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NexusButtonProps extends React.ComponentProps<typeof Button> {
  glow?: boolean;
}

export function NexusButton({ glow, className, ...props }: NexusButtonProps) {
  return (
    <Button
      className={cn(
        "rounded-xl transition-all duration-300 font-semibold active:scale-95",
        glow && "shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]",
        className
      )}
      {...props}
    />
  );
}
