import type { Metadata } from "next";
import { Band, PageTitle } from "@/components/band";
import { CallTextButtons } from "@/components/buttons";
import { QuestionPicker } from "@/components/question-picker";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Call, text or email Local Boys Pondworks about your pond.",
};

const rows = [
  ["Phone", site.phone, site.tel],
  ["Email", site.email, `mailto:${site.email}`],
  ["Facebook", "LocalBoysPondworks", site.facebook],
  ["Instagram", "local_boys_pondworks", site.instagram],
];

export default function ContactUs() {
  return (
    <>
      <PageTitle title="Contact Us" sub="Call, text or email." />
      <Band>
        <CallTextButtons />
      </Band>
      <Band tone="white">
        <h2>What&apos;s going on?</h2>
        <QuestionPicker />
      </Band>
      <Band>
        {rows.map(([label, value, href]) => (
          <a key={label} href={href} className="block border-b-2 border-stone py-3 wrap-anywhere">
            {label}
            <strong className="block text-lg">{value}</strong>
          </a>
        ))}
        <p className="mt-5">Based in Laurel, DE. No travel charge within 25 miles.</p>
      </Band>
    </>
  );
}
