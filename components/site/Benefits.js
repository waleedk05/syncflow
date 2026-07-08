"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/Section";

const benefitItems = [
  {
    title: "From scattered inputs to one elegant command center",
    description:
      "We help teams replace inbox chaos, status meetings, and duplicate tooling with a single, refined place to coordinate every moving part.",
    points: [
      "Shared visibility across product and operations",
      "Live updates without context loss",
      "A design that feels calm, premium, and intentional",
    ],
    icon: Layers3,
  },
  {
    title: "Security and compliance that looks effortless",
    description:
      "Every decision, handoff, and approval is logged with enterprise controls that make adoption simple and governance seamless.",
    points: [
      "Role-based controls and approval paths",
      "Encrypted data handling and auditability",
      "Deployment options for regulated environments",
    ],
    icon: ShieldCheck,
  },
];

export function Benefits() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <SectionHeading
        eyebrow="Why teams choose SyncFlow"
        title="A premium experience that makes execution feel effortless."
        description="The experience is designed to be beautiful enough for daily use and practical enough for high-stakes operations."
      />

      <div className="mt-10 space-y-6">
        {benefitItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className={`grid gap-6 rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-2 lg:p-8 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4 sm:p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-lg leading-8 text-slate-600">
                  {item.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <Sparkles size={16} className="mt-0.5 text-blue-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#newsletter"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-950"
                >
                  See how it works
                  <ArrowRight size={16} />
                </a>
              </div>
              <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-slate-950 p-3 shadow-sm">
                <Image
                  src="/syncflow-dashboard.svg"
                  alt="SyncFlow dashboard preview"
                  width={900}
                  height={600}
                  className="h-full w-full rounded-[18px] object-cover"
                />
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
