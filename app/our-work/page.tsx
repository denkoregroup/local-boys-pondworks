import type { Metadata } from "next";
import Image from "next/image";
import { Band, PageTitle } from "@/components/band";
import { AskBand } from "@/components/buttons";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Photos of ponds, waterfalls and fountains from Local Boys Pondworks.",
};

const gallery = [photos.hero, photos.cascade, photos.clear, photos.stonepond, photos.lilies, photos.reflect];

export default function OurWork() {
  return (
    <>
      <PageTitle title="Our Work" sub="Ponds and waterfalls we have worked on." />
      <Band>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((p) => (
            <figure key={p.alt}>
              <Image {...p} alt={p.alt} sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" className="h-75 w-full rounded-xl object-cover" />
              <figcaption className="px-1 pt-2 font-semibold">{p.alt}</figcaption>
            </figure>
          ))}
        </div>
      </Band>
      <AskBand />
    </>
  );
}
