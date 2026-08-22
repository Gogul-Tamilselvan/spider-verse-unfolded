import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export function Marquee() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".marquee-line",
        { xPercent: 12 },
        {
          xPercent: -30,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative z-10 overflow-hidden bg-ink-0 py-20 md:py-32"
      aria-label="With great power"
    >
      <p
        className="marquee-line whitespace-nowrap font-display leading-none text-white/90 will-change-transform"
        style={{ fontSize: "clamp(4rem, 16vw, 16rem)", letterSpacing: "-0.05em" }}
      >
        WITH GREAT POWER <span className="text-web">•</span> WITH GREAT POWER
      </p>
    </section>
  );
}
