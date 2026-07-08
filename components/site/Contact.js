import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { PrimaryButton } from "@/components/ui/Section";

export function Contact() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="grid gap-6 rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Let&apos;s design a better way to run the work behind your next launch.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Speak with our team about your workflow needs, security requirements, and
            rollout timeline.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="mailto:hello@syncflow.com">
              hello@syncflow.com
            </PrimaryButton>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              <Phone size={16} />
              +1 (800) 555-0182
            </a>
          </div>
        </div>
        <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-6">
          <div className="flex items-center gap-3 text-slate-700">
            <Mail size={18} />
            <span className="font-medium">hello@syncflow.com</span>
          </div>
          <div className="mt-4 flex items-center gap-3 text-slate-700">
            <MapPin size={18} />
            <span className="font-medium">Remote-first • Global support</span>
          </div>
          <div className="mt-6 rounded-[20px] border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-600">
            We typically respond within one business day and can tailor onboarding around
            your deployment model, team size, and security needs.
          </div>
        </div>
      </div>
    </section>
  );
}
