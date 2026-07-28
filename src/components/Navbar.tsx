import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ALL_SOCIALS } from "./icons";
import { BRAND_NAME, NAV_LINKS } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  /* background after scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* scroll-spy */
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector<HTMLElement>(l.href)).filter(
      Boolean,
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* mobile menu: escape to close + initial focus */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    firstLinkRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line bg-ink/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="relative z-40 mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          className="font-sans text-xl font-bold tracking-[0.18em] text-fg transition-colors hover:text-fg"
        >
          {BRAND_NAME}
          <span className="text-coral">.</span>
        </a>

        {/* desktop links */}
        <ul className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative text-sm font-medium transition-colors duration-200 ${
                    isActive ? "text-coral" : "text-body hover:text-fg"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-coral transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* animated hamburger toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative flex h-10 w-10 items-center justify-center rounded-md text-fg transition-colors hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 md:hidden"
        >
          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              open ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
            }`}
          />
          <span
            aria-hidden="true"
            className={`absolute h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              open ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
            }`}
          />
        </button>
      </nav>

      {/* click-away backdrop (transparent — visual focus stays on the solid panel) */}
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 cursor-default bg-transparent md:hidden"
        />
      )}

      {/* compact mobile dropdown panel — fully opaque so links stay legible */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`absolute inset-x-4 top-[calc(100%+10px)] z-40 origin-top overflow-hidden rounded-xl border border-line bg-ink shadow-[0_18px_50px_rgba(0,0,0,0.55)] transition-all duration-300 md:hidden ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-[0.98] opacity-0 pointer-events-none"
        }`}
      >
        <ul className="p-2">
          {NAV_LINKS.map((link, i) => {
            const isActive = active === link.href.slice(1);
            return (
              <li
                key={link.href}
                className={`transition-all duration-300 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${70 + i * 55}ms` : "0ms" }}
              >
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`group flex items-center justify-between rounded-lg px-3.5 py-3 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-surface text-coral"
                      : "text-body hover:bg-surface hover:text-fg"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-coral">0{i + 1}</span>
                    {link.label}
                  </span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="text-mute transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-coral"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* social shortcuts inside the panel */}
        <div
          className={`flex items-center justify-between border-t border-line px-4 py-3.5 transition-all duration-300 ${
            open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
          style={{ transitionDelay: open ? "300ms" : "0ms" }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
            Find me on
          </span>
          <div className="flex items-center gap-2">
            {ALL_SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-body transition-all duration-200 hover:-translate-y-0.5 hover:border-coral/50 hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
