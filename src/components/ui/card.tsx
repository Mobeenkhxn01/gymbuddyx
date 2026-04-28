import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-cyan-400/20 bg-zinc-950/80 p-6 shadow-[0_0_35px_-18px_rgba(34,211,238,0.8)] backdrop-blur",
        className,
      )}
      {...props}
    />
  );
}
