import type { HTMLAttributes } from "react";
import { cn, trackReflection } from "../../lib/utils";

type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  elevated?: boolean;
};

export function GlassPanel({ className, elevated = false, ...props }: GlassPanelProps) {
  return (
    <div
      onPointerMove={trackReflection}
      className={cn(
        elevated ? "glass-elevated" : "glass",
        "rounded-2xl",
        className,
      )}
      {...props}
    />
  );
}
