import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import city from "@/assets/cine-city.jpg";

export function CineImage() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cine-img",
        { scale: 1.12, opacity: 0.75 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 80%" },
        },
      );
      // Background drift is desktop-only; mobile keeps the still framing.
      if (!desktop) return;
      gsap.to(".cine-img", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, root);
    return () => ctx.revert();
  }, []);


  return (
    <section ref={root} className="relative z-10 bg-ink" aria-label="Cinematic still">
      <div className="relative h-[62vh] overflow-hidden md:h-[92vh]">
        <img
          src={city}
          alt="Rain-slicked New York street at night lit by red and teal light"
          loading="lazy"
          width={1920}
          height={1088}
          className="cine-img size-full object-cover will-change-transform"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-5 pb-6 md:px-10 md:pb-10">
          <p className="text-[11px] uppercase tracking-[0.4em] text-white/85">New York</p>
          <p className="text-[11px] uppercase tracking-[0.4em] text-mute">01 / 04</p>
        </div>
      </div>
    </section>
  );
}
