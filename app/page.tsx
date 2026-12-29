import Image from "next/image";
import { Band } from "@/components/band";
import { buttonClass, CallTextButtons } from "@/components/buttons";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";

const work = [photos.cascade, photos.lilies, photos.falls, photos.clear];
const spans = ["col-span-3", "col-span-2", "col-span-2", "col-span-3"];

const services = [
  ["Build it", "New ponds, waterfalls and fountains."],
  ["Stock it", "Koi, goldfish and pond plants."],
  ["Care for it", "Cleanings, maintenance, pumps, leaks and wiring."],
];

export default function Home() {
  return (
    <>
      <Image {...photos.hero} alt={photos.hero.alt} preload sizes="100vw" className="h-[clamp(360px,60vh,600px)] w-full object-cover object-[35%_50%]" />
      <Band tone="deep">
        <h1>Ponds and waterfalls, built by hand.</h1>
        <p className="mt-3">Building and pond care from Laurel, Delaware.</p>
        <CallTextButtons />
      </Band>
      <Band>
        <h2>Our pond work</h2>
        <div className="mt-4 grid grid-cols-5 gap-2">
          {work.map((p, i) => (
            <Image key={p.alt} {...p} alt={p.alt} sizes="(min-width: 1024px) 600px, 60vw" className={`${spans[i]} h-50 w-full rounded-xl object-cover md:h-80`} />
          ))}
        </div>
      </Band>
      <Band tone="white">
        <h2>What we do</h2>
        <div className="mt-4 grid gap-x-7 md:grid-cols-3">
          {services.map(([title, text]) => (
            <div key={title} className="border-t-2 border-stone py-4">
              <h3>{title}</h3>
              <p className="mt-1">{text}</p>
            </div>
          ))}
        </div>
      </Band>
      <Band tone="deep">
        <h2>25 miles from Laurel</h2>
        <p className="mt-2">No travel charge within that. A small fee beyond it.</p>
        <div className="mt-5 flex max-w-md">
          <a className={buttonClass} href={site.tel}>Call {site.phone}</a>
        </div>
      </Band>
    </>
  );
}
