"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { buttonClass } from "./buttons";

const questions = [
  "Needs cleaning",
  "Pump trouble",
  "Might be leaking",
  "Wiring problem",
  "I want koi",
  "I want a new pond",
];

export function QuestionPicker() {
  const [picked, setPicked] = useState(questions[0]);
  return (
    <>
      <div className="mt-4 flex flex-wrap gap-2">
        {questions.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => setPicked(q)}
            aria-pressed={picked === q}
            className="min-h-11.5 cursor-pointer rounded-lg border-2 border-deep px-4 font-semibold aria-pressed:bg-deep aria-pressed:text-white"
          >
            {q}
          </button>
        ))}
      </div>
      <div className="mt-5 flex max-w-md">
        <a className={buttonClass} href={`${site.sms}?body=${encodeURIComponent(`Hi, ${picked}.`)}`}>
          Text us about this
        </a>
      </div>
    </>
  );
}
