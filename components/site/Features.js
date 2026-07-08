"use client";

import { motion } from "framer-motion";
import { Blocks, ShieldCheck, Sparkles, WifiOff, Workflow, Zap } from "lucide-react";
import { SectionHeading } from "@/components/ui/Section";

const features = [
  {
    title: "Offline-ready workflows",
    description:
      "Work keeps moving even when a connection drops, with local-first state that reconciles automatically on return.",
    icon: WifiOff,
  },
  {
    title: "Secure by default",
    description:
      "Granular permissioning, audit logs, and enterprise controls are built into every layer of the workflow.",
    icon: ShieldCheck,
  },
  {
    title: "Instant automation",
    description:
      "Trigger approvals, reminders, and handoffs without adding extra tools or manual overhead.",
    icon: Zap,
  },
  {
    title: "Beautiful execution views",
    description:
      "Turn fragmented work into elegant, shared views your team actually wants to use every day.",
    icon: Blocks,
  },
  {
    title: "Cross-functional clarity",
    description:
      "Bring product, design, and operations into one aligned workspace with shared visibility.",
    icon: Workflow,
  },
  {
    title: "Premium collaboration",
    description:
      "A refined experience that feels calm, professional, and polished from intake to launch.",
    icon: Sparkles,
  },
];

export function Features() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <SectionHeading
        eyebrow="Core capabilities"
        title="Designed for teams that demand clarity at scale."
        description="Every surface is built to reduce friction, preserve context, and keep momentum high."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600">
                <Icon size={20} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-950">
                {feature.title}
              </h3>
              <p className="mt-3 text-base leading-8 text-slate-600">
                {feature.description}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
