import { cn } from "@/lib/utils";

export function DesignSeparator({ className }: { className?: string }) {
  return (
    <div 
      className={cn(
        "h-0.5 w-full bg-[linear-gradient(to_right,black_0%,#0091E5_50%,black_100%)]",
        className
      )} 
    />
  );
}