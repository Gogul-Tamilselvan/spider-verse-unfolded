import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import g1 from "@/assets/gal-1.jpg";
import g3 from "@/assets/gal-3.jpg";
import g4 from "@/assets/gal-4.jpg";

const ITEMS = [
  { n: "01", date: "June 2026", title: "THE AMAZING RETURN", img: g4 },
  { n: "02", date: "July 2026", title: "NIGHT OVER QUEENS", img: g1 },
  { n: "03", date: "Sept 2026", title: "THE ROOFTOP TAPES", img: g3 },
];

export function News() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".news-row",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 78%" },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative z-10 bg-ink-0 px-5 py-28 md:px-10 md:py-40"
      aria-labelledby="news-heading"
    >
      <div className="mx-auto max-w-[1600px]">
        <h2
          id="news-heading"
          className="mb-12 font-display text-white"
          style={{ fontSize: "clamp(2rem, 6vw, 5rem)", letterSpacing: "-0.04em" }}
        >
          LATEST
        </h2>

        <ul className="border-t border-white/10">
          {ITEMS.map((it) => (
            <li key={it.n} className="news-row border-b border-white/10">
              <a
                href="#latest"
                data-cursor="OPEN"
                className="group grid grid-cols-[48px_1fr_auto] items-center gap-5 py-7 md:grid-cols-[80px_140px_1fr_auto] md:gap-8"
              >
                <span className="font-display text-sm text-web">{it.n}</span>
                <span className="hidden text-[11px] uppercase tracking-[0.3em] text-mute md:block">
                  {it.date}
                </span>
                <span className="min-w-0">
                  <span
                    className="block font-display text-2xl leading-none text-white transition-transform duration-500 group-hover:translate-x-2 md:text-4xl"
                    style={{ letterSpacing: "-0.03em" }}
                  >
                    {it.title}
                  </span>
                  <span className="mt-2 block h-px w-0 bg-web transition-all duration-500 group-hover:w-40" />
                </span>
                <span className="flex items-center gap-4">
                  <span className="hidden h-16 w-24 overflow-hidden rounded-sm md:block">
                    <img
                      src={it.img}
                      alt=""
                      loading="lazy"
                      width={320}
                      height={200}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </span>
                  <ArrowUpRight className="size-5 text-white transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
