import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface NexusAvatarProps extends React.ComponentProps<typeof Avatar> {
  online?: boolean;
}

export function NexusAvatar({ online, className, ...props }: NexusAvatarProps) {
  return (
    <div className="relative">
      <Avatar className={cn("border-2 border-white shadow-sm", className)} {...props} />
      {online && (
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
      )}
    </div>
  );
}
