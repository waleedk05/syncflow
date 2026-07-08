"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Layers3, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/Section";

export function Showcase() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <SectionHeading
        eyebrow="Showcase"
        title="A workspace that feels as premium as the work it powers."
        description="Sophisticated UI patterns, thoughtful motion, and clear hierarchy make the experience feel unmistakably premium."
      />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="mt-10 overflow-hidden rounded-[36px] border border-slate-200 bg-[linear-gradient(135deg,_#f8fafc_0%,_#ffffff_100%)] p-4 shadow-[0_30px_90px_rgba(15,23,42,0.07)] sm:p-6 lg:p-8"
      >
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-600">
              <Layers3 size={20} />
            </div>
            <h3 className="mt-5 text-2xl font-semibold text-slate-950">
              Unified workspace
            </h3>
            <p className="mt-3 text-base leading-8 text-slate-600">
              Every motion, card, and section is tuned to feel clear, calm, and
              purpose-built for serious teams.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Visual system consistency",
                "Refined micro-interactions",
                "Flow state design",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600"
                >
                  <Sparkles size={16} className="text-blue-600" /> {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-5 text-white">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Workflow intelligence</span>
              <span className="rounded-full bg-white/10 px-2.5 py-1">Autonomous</span>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
                  <Bot size={16} className="text-blue-400" /> Suggested actions
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  <li>• Re-route approvals to Design Ops</li>
                  <li>• Sync launch card updates</li>
                  <li>• Prepare weekly review summary</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-blue-600 to-cyan-500 p-4">
                <div className="flex items-center justify-between text-sm font-medium text-white">
                  <span>Pipeline health</span>
                  <ArrowRight size={16} />
                </div>
                <p className="mt-6 text-3xl font-semibold">98%</p>
                <p className="mt-2 text-sm text-blue-50/90">Signal confidence</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
