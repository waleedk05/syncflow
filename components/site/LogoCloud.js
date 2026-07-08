const logos = ["Linear", "Vercel", "Stripe", "Raycast", "Notion", "Supabase"];

export function LogoCloud() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
      <div className="rounded-[28px] border border-slate-200 bg-white/80 px-6 py-5 shadow-sm backdrop-blur">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
          Trusted by ambitious product teams
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((logo) => (
            <div
              key={logo}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-600"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
