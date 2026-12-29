import type { Metadata } from "next";
import Image from "next/image";
import clayton from "@/assets/clayton.jpg";
import { Band, PageTitle } from "@/components/band";
import { AskBand } from "@/components/buttons";

export const metadata: Metadata = {
  title: "Meet the Boys",
  description: "The people behind Local Boys Pondworks in Laurel, Delaware.",
};

export default function MeetTheBoys() {
  return (
    <>
      <PageTitle title="Meet the Boys" sub="The people who show up at your pond." />
      <Band tone="white">
        <div className="grid gap-8 text-center sm:grid-cols-2">
          <div>
            <Image src={clayton} alt="Clayton" className="mx-auto mb-4 size-50 rounded-full object-cover object-[50%_25%]" />
            <h2>Clayton</h2>
            <p className="mt-1">Owner and Operator. Building ponds since 2019.</p>
          </div>
          <div className="self-center">
            <h2>Javontay</h2>
            <p className="mt-1">Assistant Manager.</p>
          </div>
        </div>
      </Band>
      <AskBand />
    </>
  );
}
