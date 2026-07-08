import Link from "next/link";
import { ArrowRight } from "lucide-react";

const navItems = [
  { label: "Product", href: "#features" },
  { label: "Stories", href: "#stories" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  return (
    <header className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between rounded-full border border-slate-200 bg-white/80 px-4 py-3 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
        <Link href="#" className="text-lg font-semibold tracking-tight text-slate-950">
          SyncFlow
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#newsletter"
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Book demo
          <ArrowRight size={16} />
        </Link>
      </div>
    </header>
  );
}
