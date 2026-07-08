"use client";

import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section
      id="newsletter"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
    >
      <div className="rounded-[36px] border border-slate-200 bg-[linear-gradient(135deg,_#111827_0%,_#1f2937_100%)] p-8 text-white shadow-[0_30px_90px_rgba(15,23,42,0.16)] sm:p-10 lg:p-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">
              Ready when you are
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Bring calm, clarity, and momentum to your next launch.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Join teams that want a better operating layer for strategy, delivery, and
              daily execution.
            </p>
          </div>
          <div className="w-full max-w-xl rounded-[24px] border border-white/10 bg-white/10 p-4 sm:p-5">
            <label className="block text-sm font-medium text-slate-200" htmlFor="email">
              Enter work email
            </label>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                id="email"
                type="email"
                placeholder="name@company.com"
                className="w-full rounded-full border border-white/15 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                Request access
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
