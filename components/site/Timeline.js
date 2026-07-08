"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, Layers3, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/ui/Section";

const steps = [
  {
    title: "Capture context",
    description:
      "Bring projects, requests, and approvals into one shared workspace with clear ownership.",
    icon: Compass,
  },
  {
    title: "Coordinate with ease",
    description:
      "Move work forward through elegant approvals, live updates, and intelligent handoffs.",
    icon: Layers3,
  },
  {
    title: "Launch with confidence",
    description:
      "Keep stakeholders informed and delivery on track without losing the human feel of collaboration.",
    icon: Rocket,
  },
];

export function Timeline() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <SectionHeading
        eyebrow="How it works"
        title="A thoughtful workflow from first signal to final delivery."
        description="The platform is intentionally simple to adopt and powerful enough for complex execution."
      />
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600">
                <Icon size={20} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-base leading-8 text-slate-600">
                {step.description}
              </p>
              <a
                href="#newsletter"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-950"
              >
                Learn more
                <ArrowRight size={16} />
              </a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
