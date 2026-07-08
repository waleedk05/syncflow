"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "37%", label: "Faster decision cycles" },
  { value: "12 hrs", label: "Saved per week per team" },
  { value: "3x", label: "Higher launch confidence" },
];

export function Stats() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="rounded-[32px] border border-slate-200 bg-[linear-gradient(135deg,_#111827_0%,_#1f2937_100%)] p-8 text-white shadow-[0_25px_80px_rgba(15,23,42,0.16)] sm:p-10 lg:p-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">
              Measured impact
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Built to create momentum without the operational drag.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/10 p-4"
              >
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
