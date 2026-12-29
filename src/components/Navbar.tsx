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
  const [coverVisible, setCoverVisible] = useState(true);
  useEffect(() => {
    const cover = document.getElementById("cover");
    if (pathname !== "/" || !cover) return;
    const observer = new IntersectionObserver(([entry]) => setCoverVisible(entry.isIntersecting),
      { rootMargin: "-64px 0px 0px" });
    observer.observe(cover);
    return () => observer.disconnect();
  }, [pathname]);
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
    <header ref={header} className="navbar">
      <div className="wrap nav-inner">
        <Link href="/" className="brand" aria-current={pathname === "/" ? "page" : undefined} onClick={() => setOpen(false)}>
          <DiamondMark />Sycamore DECA
        </Link>
        <button type="button" ref={toggle} className="nav-toggle inline-flex md:hidden"
          onClick={() => setOpen(value => !value)} aria-expanded={open}
          aria-controls="main-navigation" aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-navigation" aria-label="Main navigation"
          className={`mobile-nav ${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto flex-col gap-1 md:static md:flex md:max-h-none md:flex-row md:gap-8 md:overflow-visible`}>
          {NAV_ITEMS.map(({href,label}) => {
            const current = pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined;
            const highlight = href === "/join" && (open || pathname !== "/" || !coverVisible);
            return <Link key={href} href={href} aria-current={current} onClick={() => setOpen(false)}
              className={highlight ? "join-link" : ""}>{label}</Link>
          })}
        </nav>
      </div>
    </header>
  );
}
