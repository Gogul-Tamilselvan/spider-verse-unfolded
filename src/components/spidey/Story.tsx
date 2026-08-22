import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const LINES = ["EVERY CITY", "HAS A HERO."];

export function Story() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".story-reveal",
        { opacity: 0, y: 80, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={root}
      className="relative z-10 bg-ink px-5 py-32 md:px-10 md:py-48"
      aria-labelledby="story-heading"
    >
      <div className="mx-auto max-w-[1600px]">
        <p className="story-reveal text-[11px] uppercase tracking-[0.5em] text-web">01 — The story</p>
        <h2
          id="story-heading"
          className="mt-8 font-display leading-[0.88] text-white"
          style={{ fontSize: "clamp(2.6rem, 9vw, 9rem)", letterSpacing: "-0.04em" }}
        >
          {LINES.map((l) => (
            <span key={l} className="story-reveal block">
              {l}
            </span>
          ))}
        </h2>
        <p className="story-reveal mt-10 max-w-xl text-sm leading-relaxed text-mute md:text-base">
          Between the rooftops and the rain, a masked figure keeps the city breathing. No cape, no
          fortune — just a kid from Queens who decided that someone had to answer when the sirens
          started.
        </p>
      </div>
    </section>
  );
}
