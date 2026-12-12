import Image from "next/image";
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
      <Image
        src="https://cdn.prod.website-files.com/635c470cc81318fc3e9c1e0e/639a016e5a7a932efe148253_DECA%20Logo%20Blue.png"
        width={48}
        height={48}
        alt=""
        unoptimized
        className={cn("h-12 w-12 shrink-0 object-contain", variant === "light" && "bg-white p-1")}
      />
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
