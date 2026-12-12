import { Users, CalendarDays, Trophy, PencilLine, Mic, Camera, Send } from "lucide-react";
import type { ReactNode } from "react";

const symbols = { team: Users, calendar: CalendarDays, trophy: Trophy, pencil: PencilLine, mic: Mic, camera: Camera, plane: Send };

export default function ChapterBanner({ label, symbol, children }: {
  label: string;
  symbol: keyof typeof symbols;
  children: ReactNode;
}) {
  const Icon = symbols[symbol];
  return (
    <header className="chapter-banner">
      <div>
        <p className="chapter-label">{label}</p>
        {children}
      </div>
      <div className="chapter-stamp" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <defs>
            <path id="stamp-ring" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1 -148 0" />
          </defs>
          <text><textPath href="#stamp-ring" textLength="462">SYCAMORE DECA ✦ CINCINNATI, OH ✦ </textPath></text>
        </svg>
        <Icon size={84} strokeWidth={1.7} />
      </div>
    </header>
  );
}
