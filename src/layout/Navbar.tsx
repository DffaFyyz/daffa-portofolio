import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Monogram } from "../components/ui/Monogram";
import { personal } from "../data/personal";
import { cn, trackReflection } from "../lib/utils";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const threshold = Math.max(116, Math.min(180, window.innerHeight * 0.3));
      let current = "";
      for (const item of navItems) {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.getBoundingClientRect().top <= threshold) {
          current = item.href;
        }
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = "#contact";
      }
      setActiveHref(current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };
    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    const dismissOutside = (event: Event) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setIsOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setIsOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      desktop.removeEventListener("change", close);
    };
  }, [isOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:top-6">
      <nav
        ref={navRef}
        onPointerMove={trackReflection}
        aria-label="Primary navigation"
        className="glass pointer-events-auto relative mx-auto flex min-h-14 max-w-2xl items-center rounded-2xl px-2 md:min-h-[62px] md:pr-3"
      >
        <a
          href="#top"
          aria-label={`${personal.name}, back to top`}
          className="flex min-h-11 items-center gap-3 px-2 md:px-3"
          onClick={() => setIsOpen(false)}
        >
          <span data-brand="" className="shrink-0"><Monogram /></span>
          <span className="font-heading text-sm font-medium tracking-tight md:hidden">{personal.name}</span>
        </a>
        <span className="mx-3 hidden h-5 w-px bg-white/15 md:block" aria-hidden="true" />
        <div className="hidden flex-1 items-center justify-between md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
              className={cn(
                "relative flex min-h-11 items-center gap-2 px-3 text-sm transition-colors hover:text-white after:absolute after:inset-x-3 after:bottom-1 after:h-px after:bg-white/70 after:transition-transform after:duration-300",
                item.href === "#contact" && "font-medium text-white",
                activeHref === item.href
                  ? "text-text-primary after:scale-x-100"
                  : "text-text-secondary after:scale-x-0",
              )}
            >
              {item.label}
              {item.href === "#contact" && <ArrowUpRight size={15} aria-hidden="true" />}
            </a>
          ))}
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="ml-auto grid size-11 shrink-0 place-items-center md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>

        <div
          id="mobile-navigation"
          inert={!isOpen}
          className={cn(
            "absolute inset-x-0 top-[calc(100%+0.5rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-[#101010] px-5 py-2 shadow-glass transition duration-200 md:hidden",
            isOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0",
          )}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
              className={cn(
                "flex min-h-14 items-center justify-between border-b border-white/10 font-heading text-xl tracking-tight last:border-none hover:text-white",
                activeHref === item.href
                  ? "text-white"
                  : "text-text-secondary",
              )}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
              {activeHref === item.href && <span className="size-1.5 rounded-full bg-white" />}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
