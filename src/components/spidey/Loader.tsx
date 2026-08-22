import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setGone(true);
        onDone();
      },
    });

    tl.to(counter, {
      v: 100,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => setPct(Math.round(counter.v)),
    })
      .to(".loader-word", { y: -30, opacity: 0, duration: 0.5, ease: "power3.in" }, "-=0.15")
      .to(
        root.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.9,
          ease: "power4.inOut",
        },
        "-=0.2",
      );

    return () => {
      tl.kill();
    };
  }, [onDone]);

  if (gone) return null;

  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink-0"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div className="loader-word text-center">
        <p className="font-display text-[clamp(2.5rem,9vw,7rem)] leading-none text-white">
          SPIDER<span className="text-web">-</span>MAN
        </p>
        <p className="mt-4 text-[11px] uppercase tracking-[0.6em] text-mute">Loading the city</p>
      </div>
      <p className="absolute bottom-10 right-8 font-display text-4xl tabular-nums text-white/80">
        {String(pct).padStart(3, "0")}
      </p>
    </div>
  );
}
