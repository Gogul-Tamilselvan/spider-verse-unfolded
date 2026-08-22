import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import g1 from "@/assets/gal-1.jpg";
import g2 from "@/assets/gal-2.jpg";
import g3 from "@/assets/gal-3.jpg";
import g5 from "@/assets/gal-5.jpg";
import city from "@/assets/cine-city.jpg";

const ITEMS = [
  { src: g1, alt: "Silhouette crouched on a rooftop ledge", cls: "col-span-7 md:col-span-5 h-[46vh] md:h-[62vh] md:mt-20" },
  { src: g2, alt: "Gloved hand on a concrete wall", cls: "col-span-5 md:col-span-7 h-[30vh] md:h-[42vh]" },
  { src: city, alt: "Wet city street at night", cls: "col-span-12 md:col-span-7 h-[36vh] md:h-[52vh] md:-mt-24" },
  { src: g3, alt: "Rooftop water tower in red fog", cls: "col-span-6 md:col-span-5 h-[30vh] md:h-[40vh]" },
  { src: g5, alt: "Empty subway platform at night", cls: "col-span-6 md:col-span-4 md:col-start-8 h-[34vh] md:h-[50vh] md:-mt-10" },
];


export function Gallery() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gal-item").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(12% 12% 12% 12%)", scale: 1.08, opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative z-10 bg-ink px-5 py-28 md:px-10 md:py-40"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 flex items-end justify-between">
          <h2
            id="gallery-heading"
            className="font-display text-white"
            style={{ fontSize: "clamp(2rem, 6vw, 5rem)", letterSpacing: "-0.04em" }}
          >
            THE GALLERY
          </h2>
          <p className="text-[11px] uppercase tracking-[0.4em] text-mute">05 stills</p>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {ITEMS.map((it, i) => (
            <figure
              key={i}
              data-cursor="VIEW"
              className={`gal-item group relative overflow-hidden rounded-md border border-white/10 ${it.cls}`}
            >
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                width={1024}
                height={1024}
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-0 bg-white opacity-0 transition-opacity duration-500 group-hover:opacity-[0.15]" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
