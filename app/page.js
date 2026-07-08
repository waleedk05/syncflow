import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { LogoCloud } from "@/components/site/LogoCloud";
import { Features } from "@/components/site/Features";
import { Benefits } from "@/components/site/Benefits";
import { Stats } from "@/components/site/Stats";
import { Timeline } from "@/components/site/Timeline";
import { Showcase } from "@/components/site/Showcase";
import { FAQ } from "@/components/site/FAQ";
import { CTA } from "@/components/site/CTA";
import { Contact } from "@/components/site/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.12),_transparent_24%),linear-gradient(180deg,_#ffffff_0%,_#f8fafc_100%)] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <Header />

        <main className="mt-4 flex-1 space-y-6">
          <Hero />
          <LogoCloud />
          <Features />
          <Benefits />
          <Stats />
          <Timeline />
          <Showcase />
          <FAQ />
          <CTA />
          <Contact />
        </main>
      </div>
    </div>
  );
}
