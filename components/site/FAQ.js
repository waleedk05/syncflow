"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/Section";

const faqs = [
  {
    question: "How quickly can a team get started?",
    answer:
      "Most teams are fully onboarded in under a week, with guided setup and structured migration support for existing workflows.",
  },
  {
    question: "Does SyncFlow support enterprise security requirements?",
    answer:
      "Yes. Role-based controls, audit trails, and encryption are all built into the platform for compliance-ready operations.",
  },
  {
    question: "Can we use it for multi-team coordination?",
    answer:
      "Absolutely. The platform is designed to support product, design, operations, and executive teams in one connected workflow.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
    >
      <SectionHeading
        eyebrow="FAQ"
        title="Everything your team needs to move with confidence."
        description="Clear answers for teams evaluating a premium operating layer for daily execution."
      />
      <div className="mt-10 space-y-3">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.question}
              className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-3 text-left"
              >
                <span className="text-base font-semibold text-slate-950">
                  {item.question}
                </span>
                <ChevronDown
                  className={`shrink-0 text-slate-500 transition ${isOpen ? "rotate-180" : ""}`}
                  size={18}
                />
              </button>
              {isOpen ? (
                <p className="mt-4 text-base leading-8 text-slate-600">{item.answer}</p>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
