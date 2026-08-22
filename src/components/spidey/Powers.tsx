import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import g2 from "@/assets/gal-2.jpg";
import g3 from "@/assets/gal-3.jpg";
import g4 from "@/assets/gal-4.jpg";
import g5 from "@/assets/gal-5.jpg";

const ROWS = [
  {
    n: "01",
    t: "SUPER STRENGTH",
    d: "Lifting a collapsing girder is instinct now. The strength arrived first — the restraint took years.",
    img: g2,
  },
  {
    n: "02",
    t: "SPIDER SENSE",
    d: "A cold prickle at the base of the skull, half a second before the world goes wrong.",
    img: g5,
  },
  {
    n: "03",
    t: "WALL CRAWLING",
    d: "Vertical is just another street. Glass, brick, steel — the city has no ceiling.",
    img: g3,
  },
  {
    n: "04",
    t: "WEB SHOOTING",
    d: "Tensile silk fired at 60 metres a second. Chemistry homework that turned into a lifeline.",
    img: g4,
  },
];

export function Powers() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".power-row").forEach((row) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 82%" },
          defaults: { ease: "power3.out" },
        });
        tl.fromTo(row, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.9 })
          .fromTo(
            row.querySelector(".power-title"),
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.9 },
            "-=0.6",
          )
          .fromTo(
            row.querySelector(".power-img"),
            { opacity: 0, scale: 1.1 },
            { opacity: 1, scale: 1, duration: 1 },
            "-=0.5",
          );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative z-10 bg-ink px-5 py-28 md:px-10 md:py-40"
      aria-labelledby="powers-heading"
    >
      <div className="mx-auto max-w-[1600px]">
        <h2
          id="powers-heading"
          className="font-display leading-[0.9] text-white"
          style={{ fontSize: "clamp(2.4rem, 8vw, 7.5rem)", letterSpacing: "-0.04em" }}
        >
          POWERS <span className="text-web">&</span> ABILITIES
        </h2>

        <div className="mt-16 divide-y divide-white/10 border-t border-white/10">
          {ROWS.map((r) => (
            <article
              key={r.n}
              className="power-row grid grid-cols-1 items-center gap-6 py-10 md:grid-cols-[80px_1.1fr_1fr_260px] md:gap-10"
            >
              <p className="font-display text-sm text-web">{r.n}</p>
              <h3
                className="power-title font-display text-3xl leading-none text-white md:text-5xl"
                style={{ letterSpacing: "-0.03em" }}
              >
                {r.t}
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-mute">{r.d}</p>
              <div className="power-img h-40 overflow-hidden rounded-md border border-white/10 md:h-32">
                <img
                  src={r.img}
                  alt={`${r.t} visual`}
                  loading="lazy"
                  width={640}
                  height={400}
                  className="size-full object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
