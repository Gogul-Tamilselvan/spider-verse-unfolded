import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export function Finale() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-line",
        { opacity: 0, y: 70, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={root}
        className="relative z-10 overflow-hidden bg-ink px-5 py-36 md:px-10 md:py-52"
        aria-labelledby="cta-heading"
      >
        <div
          className="ambient-spotlight pointer-events-none absolute left-1/2 top-1/2 h-[90vh] w-[90vh] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(225,6,0,0.14) 0%, transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-[1400px] text-center">
          <h2
            id="cta-heading"
            className="font-display leading-[0.88] text-white"
            style={{ fontSize: "clamp(2.4rem, 8.5vw, 8rem)", letterSpacing: "-0.04em" }}
          >
            <span className="cta-line block">
              WITH GREAT <span className="text-web">POWER</span>
            </span>
            <span className="cta-line block">COMES GREAT</span>
            <span className="cta-line block text-web">RESPONSIBILITY.</span>
          </h2>
          <a
            href="#story"
            data-cursor="ENTER"
            className="btn-sweep cta-line mt-12 inline-flex rounded-full border border-white/40 px-9 py-4 text-[11px] uppercase tracking-[0.35em] text-white"
          >
            Enter the world
          </a>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-ink-0 px-5 py-12 md:px-10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="font-display text-3xl text-white md:text-5xl" style={{ letterSpacing: "-0.04em" }}>
            SPIDER<span className="text-web">-</span>MAN
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {["Story", "Powers", "Gallery", "Latest"].map((l) => (
              <a
                key={l}
                href="#story"
                className="text-[11px] uppercase tracking-[0.3em] text-mute transition-colors hover:text-white"
              >
                {l}
              </a>
            ))}
          </nav>
          <div className="flex gap-6">
            {["IG", "X", "YT"].map((s) => (
              <a
                key={s}
                href="#story"
                className="text-[11px] uppercase tracking-[0.3em] text-mute transition-colors hover:text-web"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-[1600px] text-[10px] uppercase tracking-[0.3em] text-mute/70">
          © 2026 — An original fan-made cinematic concept
        </p>
      </footer>
    </>
  );
}
