import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({ title, description, back, action, label }: {
  title: string;
  description?: ReactNode;
  back?: boolean;
  action?: ReactNode;
  label?: string;
}) {
  return (
    <header className="page-intro wrap">
      <div>
        {back && <Link className="text-link back" href="/compete"><ArrowLeft />Competition prep</Link>}
        {label && <p className="kicker">{label}</p>}
        <h1>{title}</h1>
        {description && <p className="intro-note">{description}</p>}
      </div>
      {action}
    </header>
  );
}
