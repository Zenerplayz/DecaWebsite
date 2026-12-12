"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { DiamondMark } from "./DiamondMark";

const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/calendar", label: "Calendar" },
  { href: "/compete", label: "Compete" },
  { href: "/socials", label: "Gallery" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-pine-900/95 backdrop-blur-sm border-b border-gold-500/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setOpen(false)}
        >
          <DiamondMark className="h-7 w-7 text-gold-400 transition-transform group-hover:scale-105" />
          <span className="font-display text-2xl font-bold tracking-wide uppercase text-white">
            Sycamore DECA
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-gold-400"
                    : "text-stone-100/85 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/join"
            className="rounded-sm bg-gold-500 px-4 py-2 text-sm font-bold text-pine-950 transition-colors hover:bg-gold-400"
          >
            Join DECA
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-sm p-2 text-stone-100 hover:bg-pine-800 hover:text-white"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-pine-950 px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-sm px-3 py-2 text-sm font-medium text-stone-100 hover:bg-pine-800"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/join"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-sm bg-gold-500 px-3 py-2.5 text-center text-sm font-bold text-pine-950"
          >
            Join DECA
          </Link>
        </div>
      )}
    </header>
  );
}
