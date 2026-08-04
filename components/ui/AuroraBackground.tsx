import { cn } from "@/lib/utils";

export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -top-40 left-1/4 h-[36rem] w-[36rem] rounded-full bg-accent-blue/25 blur-[140px] animate-aurora-1" />
      <div className="absolute top-1/3 right-0 h-[30rem] w-[30rem] rounded-full bg-accent-violet/25 blur-[140px] animate-aurora-2" />
      <div className="absolute bottom-0 left-0 h-[26rem] w-[26rem] rounded-full bg-accent-cyan/15 blur-[140px] animate-aurora-3" />
    </div>
  );
}
