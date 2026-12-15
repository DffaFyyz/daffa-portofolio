import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

const vertex = `
attribute vec2 position;
varying vec2 vUv;

void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragment = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform vec3 uPointer;

// The lit edge is much narrower than the roll of cloth underneath it.
float fold(float distanceToEdge, float width, float phase) {
  float d = distanceToEdge / width;
  float face = exp2(-abs(d) * (d < 0.0 ? 7.0 : 2.5));
  float rim = exp2(-abs(d) * 31.0);
  float thread = sin(d * 74.0 + phase) * sin(d * 39.0 - phase);
  float ripple = sin(d * 14.0 + phase + sin(d * 7.0));
  return face * (0.55 + 0.16 * ripple + 0.06 * thread) + 0.31 * rim;
}

void main() {
  float t = uTime * 0.155;
  float x = vUv.x;
  float y = 1.0 - vUv.y;
  // Lift the existing folds locally, keeping unlit areas black.
  vec2 offset = (vec2(x, y) - uPointer.xy) * vec2(uAspect, 1.0);
  float lift = uPointer.z * exp2(-22.0 * dot(offset, offset));
  y += 0.032 * lift;
  float spread = mix(0.67, 1.0, smoothstep(0.5, 1.6, uAspect));
  float bend = sin(x * 5.4 + t) * 0.038;
  float crest = 0.48 - 0.15 * cos(7.95 * x - 0.86 + sin(t) * 0.34) * spread
              + 0.035 * sin(12.0 * x + t * 0.7) + bend;
  float width = 0.14 + 0.05 * cos(9.0 * x + t);
  float twist = sin(x * 6.5 + t * 0.72 - 0.85);
  float back = 0.50 + spread * (0.12 * cos(8.2 * x + t * 0.4) - 0.075 * sin(5.0 * x - t));

  float silk = fold(y - crest, width, x * 8.0 + t);
  silk += 0.44 * fold(y - crest + twist * 0.084, width * 0.86, x * 5.2 - t);
  silk += 0.30 * fold(y - crest - twist * 0.16, width * 1.3, x * 7.0);
  silk += 0.55 * fold(back - y, 0.18, x * 10.0 - t);
  silk += 0.19 * fold(back - y + 0.07 + bend, 0.11, x * 12.0 + t);

  // Keep the strongest reflections either side of the name.
  float sides = smoothstep(0.08, 0.51, abs(x - 0.5));
  float light = silk * (0.10 + sides * 0.61) * (1.0 + 0.65 * lift);
  light *= smoothstep(0.05, 0.29, y) * (1.0 - smoothstep(0.59, 0.9, y));
  gl_FragColor = vec4(vec3(light / (1.0 + light * 0.55)), 1.0);
}
`;

export function AnimatedBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({ depth: false, antialias: false, powerPreference: "low-power" });
    } catch {
      // The static silk artwork also covers devices without WebGL.
      return;
    }
    const { gl } = renderer;
    const geometry = new Triangle(gl);
    const pointer = new Float32Array([0.5, 0.5, 0]);
    const program = new Program(gl, {
      vertex, fragment,
      depthTest: false,
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uAspect: { value: 1 }, uPointer: { value: pointer } },
    });
    if (!gl.getProgramParameter(program.program, gl.LINK_STATUS)) {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return;
    }
    const mesh = new Mesh(gl, { geometry, program });
    let frame = 0;
    let last = 0;
    let visible = false;

    const hero = root.parentElement!;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)");
    let targetX = 0.5, targetY = 0.5, strength = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !mouse.matches || motion.matches) return;
      const rect = hero.getBoundingClientRect();
      targetX = (event.clientX - rect.left) / rect.width;
      targetY = (event.clientY - rect.top) / rect.height;
      if (!strength) {
        pointer[0] = targetX;
        pointer[1] = targetY;
      }
      strength = 1;
    };
    const release = () => { strength = 0; };

    const render = (now: number) => {
      if (!last || now - last >= 1000 / 30 - 1) {
        const dt = last ? Math.min(now - last, 80) / 1000 : 0;
        const ease = 1 - Math.exp(-dt * 9);
        pointer[0] += (targetX - pointer[0]) * ease;
        pointer[1] += (targetY - pointer[1]) * ease;
        pointer[2] += (strength - pointer[2]) * ease;
        program.uniforms.uTime.value += dt;
        last = now;
        renderer.render({ scene: mesh });
      }
      frame = requestAnimationFrame(render);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      strength = pointer[2] = 0;
      if (visible && !document.hidden && !motion.matches && !gl.isContextLost()) {
        frame = requestAnimationFrame(render);
      }
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = root;
      if (!width || !height) return;
      renderer.dpr = Math.min(devicePixelRatio, 1.5, Math.sqrt(1_600_000 / (width * height)));
      renderer.setSize(width, height);
      program.uniforms.uAspect.value = width / height;
      last = 0;
    });
    const lost = () => {
      cancelAnimationFrame(frame);
      gl.canvas.remove();
    };
    root.appendChild(gl.canvas);
    resize.observe(root);
    intersection.observe(root);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", release);
    window.addEventListener("blur", release);
    window.addEventListener("scroll", release, { passive: true });
    gl.canvas.addEventListener("webglcontextlost", lost);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      intersection.disconnect();
      resize.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", release);
      window.removeEventListener("blur", release);
      window.removeEventListener("scroll", release);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      gl.canvas.removeEventListener("webglcontextlost", lost);
      lost();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <div ref={rootRef} aria-hidden="true" className="silk -z-10" />;
}
