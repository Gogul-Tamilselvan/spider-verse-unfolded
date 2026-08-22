import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { SmoothScroll } from "@/components/spidey/SmoothScroll";
import { Cursor } from "@/components/spidey/Cursor";
import { Loader } from "@/components/spidey/Loader";
import { Nav } from "@/components/spidey/Nav";
import { Hero } from "@/components/spidey/Hero";
import { Story } from "@/components/spidey/Story";
import { CineImage } from "@/components/spidey/CineImage";
import { Powers } from "@/components/spidey/Powers";
import { Marquee } from "@/components/spidey/Marquee";
import { Gallery } from "@/components/spidey/Gallery";
import { News } from "@/components/spidey/News";
import { Finale } from "@/components/spidey/Finale";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Spider-Man — A Cinematic Web Experience" },
      {
        name: "description",
        content:
          "Scroll through a cinematic Spider-Man movie experience: massive typography, layered artwork and motion-designed storytelling from the rooftops of New York.",
      },
      { property: "og:title", content: "Spider-Man — A Cinematic Web Experience" },
      {
        property: "og:description",
        content:
          "A dark, editorial, scroll-driven movie landing page: hero collage, powers, gallery and the city that made him.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  return (
    <div className="relative bg-ink text-white">
      <SmoothScroll />
      <Cursor />
      <Loader onDone={onDone} />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Story />
        <CineImage />
        <Powers />
        <Marquee />
        <Gallery />
        <News />
        <Finale />
      </main>
    </div>
  );
}
