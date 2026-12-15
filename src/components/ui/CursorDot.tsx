import { useEffect, useRef } from "react";

const motionQuery = "(hover: hover) and (pointer: fine) and (forced-colors: none) and (prefers-reduced-motion: no-preference)";
const dots = Array.from({ length: 16 }, (_, i) => (
  <g key={i} transform={`rotate(${i * 22.5})`}>
    <circle cy="-14" r={i % 4 === 0 ? 1.5 : 1.05} />
  </g>
));

export function CursorDot() {
  const orbitRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const orbit = orbitRef.current!;
    const enabled = window.matchMedia(motionQuery);
    let x = 0, y = 0, previousX = 0, previousY = 0;
    let angle = 0, speed = 0, lastTime = 0, frame = 0;
    let scrollY = window.scrollY, scrollTurn = 0, sweep = 0;
    const maxTurn = 42;

    const hide = () => {
      cancelAnimationFrame(frame);
      frame = speed = scrollTurn = 0;
      orbit.removeAttribute("data-visible");
      orbit.removeAttribute("data-pressed");
      orbit.removeAttribute("data-scrolling");
    };

    // The native dot stays precise. Only the surrounding dots have momentum.
    const draw = (time: number) => {
      const dt = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;
      const distance = Math.hypot(x - previousX, y - previousY);
      previousX = x;
      previousY = y;
      speed = Math.min(0.38, speed * Math.exp(-dt / 145) + distance * 0.0014);
      angle = (angle + speed * dt) % 360;
      if (scrollTurn) {
        const turn = scrollTurn * (1 - Math.exp(-dt / 125));
        scrollTurn -= turn;
        // Let the highlight travel faster than the ring, fading as momentum runs out.
        angle = (angle + turn) % 360;
        sweep = (sweep + turn * 1.5) % 360;
        const intensity = Math.sqrt(Math.abs(scrollTurn) / maxTurn);
        orbit.style.setProperty("--sweep", `${sweep}deg`);
        orbit.style.setProperty("--shade", String(1 - .72 * intensity));
        if (Math.abs(scrollTurn) < 0.15) {
          scrollTurn = 0;
          orbit.removeAttribute("data-scrolling");
          // The page may have moved a different control under a stationary mouse.
          const target = document.elementFromPoint(x, y);
          orbit.toggleAttribute("data-action", !!target?.closest("a[href], button:enabled"));
        }
      }
      orbit.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`;
      frame = speed > 0.002 || scrollTurn ? requestAnimationFrame(draw) : 0;
    };

    const schedule = () => {
      if (frame) return;
      lastTime = 0;
      frame = requestAnimationFrame(draw);
    };

    const scroll = () => {
      const delta = window.scrollY - scrollY;
      scrollY = window.scrollY;
      if (!delta || !enabled.matches || !orbit.hasAttribute("data-visible")) return;
      // Reverse immediately and limit momentum on large jumps or fast trackpad flicks.
      if (delta * scrollTurn < 0) scrollTurn = 0;
      scrollTurn = Math.max(-maxTurn, Math.min(maxTurn, scrollTurn + delta * .36));
      orbit.setAttribute("data-scrolling", "");
      speed = 0;
      schedule();
    };

    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      const target = event.target;
      if (!(target instanceof Element) || target.closest("input, textarea, [contenteditable], dialog")) return hide();
      x = event.clientX;
      y = event.clientY;
      if (!orbit.hasAttribute("data-visible")) {
        previousX = x;
        previousY = y;
        orbit.setAttribute("data-visible", "");
      }
      orbit.toggleAttribute("data-action", !!target.closest("a[href], button:enabled"));
      orbit.toggleAttribute("data-pressed", (event.buttons & 1) !== 0);
      schedule();
    };

    enabled.addEventListener("change", hide);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move);
    window.addEventListener("pointerup", move);
    window.addEventListener("pointercancel", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("keydown", hide);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      enabled.removeEventListener("change", hide);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerup", move);
      window.removeEventListener("pointercancel", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", hide);
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg ref={orbitRef} className="cursor-orbit" viewBox="-24 -24 48 48" aria-hidden="true">
      {dots}
    </svg>
  );
}
