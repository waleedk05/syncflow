"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, PlayCircle, Sparkles } from "lucide-react";
import { Badge, PrimaryButton, SecondaryButton } from "@/components/ui/Section";

const metrics = [
  { value: "4.9/5", label: "Average CSAT" },
  { value: "10k+", label: "Weekly syncs" },
  { value: "99.98%", label: "Uptime" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_35%),linear-gradient(135deg,_#ffffff_0%,_#f8fafc_100%)] px-6 py-10 shadow-[0_20px_70px_rgba(15,23,42,0.06)] sm:px-8 lg:px-12 lg:py-16">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.45)_50%,transparent_100%)]" />
      <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <Badge className="border-slate-200 bg-white/80 text-slate-600">
            <Sparkles size={12} className="mr-2" />
            New • Enterprise coordination OS
          </Badge>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            The calm operating system for modern team execution.
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 sm:text-xl">
            SyncFlow unifies planning, approvals, and delivery in one beautiful workspace
            designed for high-trust teams that move fast.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="#newsletter">Create free account</PrimaryButton>
            <SecondaryButton href="#stories">
              <PlayCircle size={16} className="mr-2" />
              Watch overview
            </SecondaryButton>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Live collaboration", "Offline-ready", "Enterprise-grade security"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-sm text-slate-600 shadow-sm"
                >
                  <CheckCircle2 size={16} className="text-blue-600" />
                  {item}
                </div>
              ),
            )}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm"
              >
                <p className="text-lg font-semibold text-slate-950">{metric.value}</p>
                <p className="mt-1 text-sm text-slate-500">{metric.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="rounded-[28px] border border-slate-200 bg-slate-950 p-4 text-white shadow-[0_25px_80px_rgba(15,23,42,0.28)]"
        >
          <div className="rounded-[24px] border border-white/10 bg-white/10 p-4">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Execution board</span>
              <span>Live now</span>
            </div>
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Launch readiness</span>
                  <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                    92%
                  </span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/10">
                  <div className="h-2 w-[92%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Pending approvals</span>
                  <span className="text-slate-300">4 open</span>
                </div>
                <div className="mt-3 flex gap-2">
                  {["AL", "JM", "RK"].map((name) => (
                    <div
                      key={name}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white"
                    >
                      {name}
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                <div className="flex items-start justify-between gap-3 text-sm">
                  <div>
                    <p className="font-medium">Security posture</p>
                    <p className="mt-1 text-slate-300">
                      Encrypted, audited, and policy-ready.
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-sm font-semibold text-white">
                    72%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
