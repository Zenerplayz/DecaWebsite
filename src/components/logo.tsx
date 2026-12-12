import { cn } from "@/lib/utils";

export default function Logo({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span aria-hidden="true" className="mx-1 h-4 w-4 rotate-45 shrink-0 border-[4px] border-[#f6bb1c]" />
      <span
        className={cn(
          "font-display text-xl font-bold tracking-tight",
          variant === "light" ? "text-white" : "text-pine-950"
        )}
      >
        Sycamore DECA
      </span>
    </span>
  );
}
