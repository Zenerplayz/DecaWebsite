import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "Page not found | Sycamore DECA" };

export default function NotFound() {
  return (
    <div className="wrap section">
      <p className="kicker">404</p>
      <h1>Page not found</h1>
      <p className="intro-note">The page may have moved. You can start again from the chapter homepage or go straight to practice.</p>
      <div className="flow mt-8">
        <Link className="btn" href="/">Chapter homepage <ArrowRight /></Link>
        <Link className="text-link" href="/compete/practice">Practice tests <ArrowRight /></Link>
      </div>
    </div>
  );
}
