import type { Metadata } from "next";
import Image from "next/image";
import { Band, PageTitle } from "@/components/band";
import { AskBand } from "@/components/buttons";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "About",
  description: "How Local Boys Pondworks looks after ponds, and where we work.",
};

export default function About() {
  return (
    <>
      <PageTitle title="About" sub="A pond construction business from Laurel, Delaware." />
      <Image {...photos.falls} alt={photos.falls.alt} preload sizes="100vw" className="h-90 w-full object-cover md:h-120" />
      <Band>
        <h2>How we look after a pond</h2>
        <p className="mt-3">We keep our own koi, and we focus on filtration and aeration.</p>
        <p className="mt-3">A yearly cleaning helps preserve your liner and your fish&apos;s health.</p>
        <p className="mt-3">The wrong simple solution can create more issues, so ask us first.</p>
      </Band>
      <Band tone="white">
        <h2>Where we work</h2>
        <p className="mt-3">We are based in Laurel and are not a storefront. There is no travel charge within 25 miles, and a small fee beyond that.</p>
      </Band>
      <AskBand />
    </>
  );
}
