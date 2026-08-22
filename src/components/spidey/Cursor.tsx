import { useEffect, useRef, useState } from "react";
import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/useCinematic";

export function Cursor() {
  const desktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!desktop || reduced) return;
    const el = dot.current;
    if (!el) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let frame = 0;

    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor],a,button",
      );
      if (target) {
        setActive(true);
        setLabel(target.dataset["cursor"] ?? null);
      } else {
        setActive(false);
        setLabel(null);
      }
    };

    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [desktop, reduced]);

  if (!desktop || reduced) return null;

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border border-white/60 text-[10px] font-medium uppercase tracking-[0.2em] text-white mix-blend-difference transition-[width,height,background-color] duration-300"
      style={{
        width: active ? (label ? 76 : 44) : 10,
        height: active ? (label ? 76 : 44) : 10,
        backgroundColor: active ? "transparent" : "#fff",
      }}
    >
      {label}
    </div>
  );
}
