"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { DiamondMark } from "./DiamondMark";

const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/calendar", label: "Calendar" },
  { href: "/compete", label: "Compete" },
  { href: "/socials", label: "Gallery" },
  { href: "/join", label: "Join DECA" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    function dismissOutside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", dismissOnEscape);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("pointerdown", dismissOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", dismissOnEscape);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("pointerdown", dismissOutside);
    };
  }, [open]);

  return (
    <header ref={header} className="sticky top-0 z-40 bg-pine-900/95 backdrop-blur-sm border-b border-gold-500/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          aria-current={pathname === "/" ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          <DiamondMark className="h-7 w-7 text-gold-400 transition-transform group-hover:scale-105" />
          <span className="font-display text-2xl font-bold tracking-wide uppercase text-white">
            Sycamore DECA
          </span>
        </Link>

        <button
          type="button"
          ref={toggle}
          className="md:hidden inline-flex items-center justify-center rounded-sm p-3 text-stone-100 hover:bg-pine-800 hover:text-white"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`mobile-nav ${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto flex-col gap-1 border-t border-white/10 bg-pine-950 p-4 md:static md:flex md:max-h-none md:flex-row md:items-center md:gap-7 md:overflow-visible md:border-none md:bg-transparent md:p-0`}
        >
          {NAV_ITEMS.map(({ href, label }) => {
            const current = pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "location" : undefined;
            const color = href === "/join"
              ? "bg-gold-500 px-4 text-center font-bold text-pine-950 hover:bg-gold-400"
              : `px-3 md:px-0 font-medium hover:bg-pine-800 md:hover:bg-transparent ${current ? "text-gold-400" : "text-stone-100/90 hover:text-white"}`;
            return (
              <Link
                key={href}
                href={href}
                aria-current={current}
                onClick={() => setOpen(false)}
                className={`shrink-0 rounded-sm py-3 md:py-2 text-sm transition-colors ${color} ${current ? "underline underline-offset-4" : ""}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
