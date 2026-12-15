import type { PointerEvent } from "react";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

let reflectionMedia: MediaQueryList | undefined;

export function trackReflection(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  reflectionMedia ??= window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  if (!reflectionMedia.matches) return;
  const surface = event.currentTarget;
  const { left } = surface.getBoundingClientRect();
  surface.style.setProperty("--light-x", `${Math.round(event.clientX - left)}px`);
}
