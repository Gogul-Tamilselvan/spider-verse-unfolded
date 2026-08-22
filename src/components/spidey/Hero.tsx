import { useEffect, useRef } from "react";
import { Play } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import maskImg from "@/assets/hero-mask.png";
import prev1 from "@/assets/gal-4.jpg";
import prev2 from "@/assets/gal-1.jpg";

const TITLE = "SPIDER-MAN";

const STICKERS = [
  { label: "I ♥ NY", rot: -8, cls: "left-[6%] top-[26%] bg-web text-white", depth: -1 },
  { label: "NYC", rot: 7, cls: "right-[8%] top-[18%] bg-white text-ink", depth: 1 },
  { label: "QUEENS 74", rot: -4, cls: "left-[5%] bottom-[16%] bg-ink-3 text-white", depth: -1.6 },
  { label: "★ ISSUE 01", rot: 3, cls: "right-[6%] bottom-[12%] bg-white text-ink", depth: 1.4 },
  { label: "AIR MAIL", rot: -2, cls: "right-[26%] top-[12%] bg-ink-2 text-mute", depth: 0.8 },
  { label: "WEB-HEAD", rot: 6, cls: "left-[24%] top-[13%] bg-white text-ink", depth: -0.7 },
];


export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const maskWrap = useRef<HTMLDivElement>(null);

  // Entrance timeline
  useEffect(() => {
    if (!ready || !root.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([".hero-char", ".hero-mask", ".hero-sticker", ".hero-side"], {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          rotate: (i: number, t: Element) => Number((t as HTMLElement).dataset["rot"] ?? 0),
        });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-atmos", { opacity: 0 }, { opacity: 1, duration: 1.3 })
        .fromTo(
          ".hero-char",
          { opacity: 0, yPercent: 80, scale: 0.95, rotateX: 20 },
          { opacity: 1, yPercent: 0, scale: 1, rotateX: 0, duration: 1.1, stagger: 0.05 },
          "-=0.9",
        )
        .fromTo(
          ".hero-glow",
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 1.2 },
          "-=0.8",
        )
        .fromTo(
          ".hero-mask",
          { opacity: 0, scale: 0.9, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 1.3 },
          "-=0.9",
        )
        .fromTo(
          ".hero-sticker",
          { opacity: 0, scale: 0, rotate: 0 },
          {
            opacity: 1,
            scale: 1,
            rotate: (_i: number, t: Element) => Number((t as HTMLElement).dataset["rot"] ?? 0),
            duration: 0.7,
            stagger: 0.1,
            ease: "back.out(1.6)",
          },
          "-=0.5",
        )
        .fromTo(
          ".hero-side",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 },
          "-=0.9",
        );
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // Scroll choreography (camera push-in + exit)
  useEffect(() => {
    if (!ready || !root.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    if (reduced) return;

    // Mobile / touch: no pin, no background drift, no depth parallax.
    // Keep a single cinematic hand-off as the hero leaves the viewport.
    if (!isDesktop) {
      const ctx = gsap.context(() => {
        gsap.to(".hero-stage", {
          opacity: 0,
          scale: 0.97,
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        gsap.to(".hero-veil", {
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "40% top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }, root);
      return () => {
        ctx.revert();
        ScrollTrigger.refresh();
      };
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=140%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(".hero-title", { xPercent: -18, ease: "none" }, 0)
        .to(".hero-mask", { scale: 1.15, y: -40, ease: "none" }, 0)
        .to(".hero-bg", { yPercent: 8, scale: 1.08, ease: "none" }, 0)
        .to(".hero-side", { y: -60, opacity: 0.15, ease: "none" }, 0);

      STICKERS.forEach((s, i) => {
        tl.to(
          `.hero-sticker-${i}`,
          { x: `${s.depth * 6}vw`, y: s.depth * -60, ease: "none" },
          0,
        );
      });

      // exit
      tl.to(".hero-stage", { scale: 0.94, opacity: 0, filter: "blur(6px)", ease: "power2.in" }, 0.7)
        .to(".hero-veil", { opacity: 1, ease: "none" }, 0.6);
    }, root);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [ready]);

  // Mask 3D tilt (desktop + fine pointer only)
  useEffect(() => {
    const el = maskWrap.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    if (reduced || !fine) return;


    const qx = gsap.quickTo(el, "rotateY", { duration: 0.6, ease: "power3.out" });
    const qy = gsap.quickTo(el, "rotateX", { duration: 0.6, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      qx(gsap.utils.clamp(-6, 6, px * 6));
      qy(gsap.utils.clamp(-6, 6, -py * 6));
    };
    const leave = () => {
      qx(0);
      qy(0);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative isolate min-h-[100svh] w-full overflow-hidden bg-ink"
      aria-label="Spider-Man hero"
    >
      {/* atmosphere */}
      <div className="hero-atmos pointer-events-none absolute inset-0 -z-10">
        <div className="hero-bg absolute inset-0">
          <div className="dot-grid ambient-grid absolute inset-0 opacity-[0.07]" />
          <div
            className="ambient-spotlight absolute left-1/2 top-1/2 h-[130vh] w-[130vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
            style={{
              background:
                "radial-gradient(circle, rgba(225,6,0,0.16) 0%, rgba(225,6,0,0.05) 35%, transparent 68%)",
            }}
          />
        </div>
        <div className="grain absolute inset-0 overflow-hidden" />
      </div>

      <div className="hero-stage relative flex min-h-[100svh] flex-col justify-center pt-24 pb-14">
        {/* TITLE */}
        <h1
          className="hero-title pointer-events-none relative z-10 whitespace-nowrap text-center font-display leading-[0.82] text-white"
          style={{
            fontSize: "clamp(4rem, 15vw, 17rem)",
            letterSpacing: "-0.05em",
            perspective: "800px",
          }}
        >
          {TITLE.split("").map((c, i) => (
            <span key={i} className="hero-char inline-block will-change-transform">
              {c}
            </span>
          ))}
        </h1>

        {/* glow + mask */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-[46%] justify-center">
          <div
            className="hero-glow absolute h-[62vh] w-[62vh] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(0,0,0,0.92) 30%, rgba(0,0,0,0.6) 52%, transparent 72%)",
            }}
          />
          <div
            ref={maskWrap}
            className="hero-mask relative z-30 will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <img
              src={maskImg}
              alt="Masked hero in a red and black suit emerging from darkness"
              width={1024}
              height={1280}
              fetchPriority="high"
              className="h-[46vh] w-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.85)] md:h-[62vh]"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 0%, black 62%, rgba(0,0,0,0.35) 84%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, black 62%, rgba(0,0,0,0.35) 84%, transparent 100%)",
              }}
            />

          </div>
        </div>

        {/* stickers */}
        <div className="pointer-events-none absolute inset-0 z-40 hidden md:block">
          {STICKERS.map((s, i) => (
            <button
              key={s.label}
              type="button"
              data-rot={s.rot}
              data-cursor="HOVER"
              style={{ ["--rot" as string]: `${s.rot}deg`, transform: `rotate(${s.rot}deg)` }}
              className={`hero-sticker hero-sticker-${i} sticker pointer-events-auto absolute rounded-[3px] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] shadow-[0_8px_24px_rgba(0,0,0,0.5)] ${s.cls}`}
            >
              {s.label}
            </button>
          ))}

          {/* speech bubble */}
          <div className="hero-sticker anim-bob pointer-events-none absolute right-[6%] top-[31%]">
            <div className="relative rounded-xl border border-white/40 bg-ink-2/90 px-3 py-1.5 font-editorial text-xs italic text-white">
              HOVER
              <span className="absolute -bottom-1.5 left-4 size-3 rotate-45 border-b border-r border-white/40 bg-ink-2/90" />
            </div>
          </div>
        </div>

        {/* left content */}
        <div className="relative z-40 mx-auto mt-8 flex w-full max-w-[1600px] flex-col gap-10 px-5 md:mt-0 md:flex-row md:items-end md:justify-between md:px-10">
          <div className="hero-side">
            <p className="mb-3 text-[11px] uppercase tracking-[0.4em] text-mute">View previews</p>
            <div className="flex gap-3">
              {[
                { src: prev1, label: "Teaser" },
                { src: prev2, label: "Trailer" },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  data-cursor="PLAY"
                  className="group relative h-20 w-32 overflow-hidden rounded-md border border-white/15 md:h-24 md:w-40"
                >
                  <img
                    src={p.src}
                    alt={`${p.label} preview still`}
                    loading="lazy"
                    width={640}
                    height={400}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 bg-ink-0/55 transition-colors duration-500 group-hover:bg-ink-0/35" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <Play className="size-5 text-white transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <span className="absolute bottom-1.5 left-2 text-[10px] uppercase tracking-[0.2em] text-white/90">
                    {p.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* right quote */}
          <div className="hero-side max-w-xs md:text-right">
            <p className="font-editorial text-lg italic leading-snug text-white/90 md:text-xl">
              “With great <strong className="font-bold not-italic text-web">POWER</strong> comes
              great <strong className="font-bold not-italic text-web">RESPONSIBILITY</strong>”
            </p>
            <a
              href="#story"
              data-cursor="OPEN"
              className="btn-sweep mt-5 inline-flex rounded-full border border-white/40 px-6 py-2.5 text-[11px] uppercase tracking-[0.3em] text-white"
            >
              Learn more
            </a>
          </div>
        </div>

        {/* hanging spider */}
        <div className="pointer-events-none absolute right-6 top-0 z-40 hidden lg:block">
          <div className="anim-swing flex flex-col items-center">
            <span className="anim-thread block h-28 w-px bg-white/60" />
            <svg viewBox="0 0 24 24" className="size-4 fill-white/80" aria-hidden>
              <circle cx="12" cy="12" r="4" />
              <path
                d="M8 9L3 5M16 9l5-4M7 12H2m20 0h-5M8 15l-5 4m13-4l5 4"
                stroke="currentColor"
                strokeWidth="1"
                className="text-white/70"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="hero-veil pointer-events-none absolute inset-0 z-[45] bg-ink-0 opacity-0" />
    </section>
  );
}
