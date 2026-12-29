import { site } from "@/lib/site";
import { Band } from "./band";

export const buttonClass =
  "flex min-h-14 flex-1 items-center justify-center rounded-lg bg-accent px-5 font-bold text-white";

export function CallTextButtons() {
  return (
    <div className="mt-5 flex max-w-md gap-2.5">
      <a className={buttonClass} href={site.tel}>Call us</a>
      <a className={buttonClass} href={site.sms}>Text us</a>
    </div>
  );
}

export function AskBand() {
  return (
    <Band tone="deep">
      <h2>Got a pond question?</h2>
      <p className="mt-2">Call or text {site.phone}.</p>
      <CallTextButtons />
    </Band>
  );
}
