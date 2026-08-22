import { useEffect, useState } from "react";
import { Search } from "lucide-react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ink-0/60 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10"
      >
        <button
          type="button"
          aria-label="Open menu"
          className="group flex flex-col gap-[6px] p-2"
          data-cursor="MENU"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block h-px bg-white transition-all duration-300 group-hover:bg-web"
              style={{ width: i === 1 ? 16 : 24 }}
            />
          ))}
        </button>

        <p className="font-display text-sm uppercase tracking-[0.4em] text-white/80 md:text-base">
          2026
        </p>

        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-white/80 transition-colors duration-300 hover:border-web hover:text-white"
          data-cursor="FIND"
        >
          <Search className="size-3.5" aria-hidden />
          <span className="hidden sm:inline">Search</span>
        </button>
      </nav>
    </header>
  );
}
