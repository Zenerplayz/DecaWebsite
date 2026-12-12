import type { ReactNode } from "react";

export default function ChapterBanner({ label, children }: {
  label: string;
  children: ReactNode;
}) {
  return (
    <header className="chapter-banner">
      <div>
        <p className="chapter-label">{label}</p>
        {children}
      </div>
    </header>
  );
}
