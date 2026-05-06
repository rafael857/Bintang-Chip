import { Metadata } from "next";
import Card from "@/components/Card";
import { ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "About | BintangChip",
  description: "Discover BintangChip's mission, vision, core values, and semiconductor expertise.",
};

const values = [
  {
    title: "Integrity",
    description: "We always deliver honest and transparent sourcing for every semiconductor order.",
    icon: <ShieldCheck size={24} />,
  },
  {
    title: "Innovation",
    description: "We prioritize future-ready components and smart sourcing strategies for modern systems.",
    icon: <Sparkles size={24} />,
  },
  {
    title: "Reliability",
    description: "Our customers trust us for consistent quality, rapid fulfillment, and responsive support.",
    icon: <TrendingUp size={24} />,
  },
];

const timeline = [
  { year: "2021", label: "Established in Jakarta with a focus on semiconductor components." },
  { year: "2022", label: "Expanded supplier partnerships across APAC for premium inventory." },
  { year: "2023", label: "Launched streamlined sourcing and consultation services." },
  { year: "2024", label: "Reinforced fast delivery and quality assurance for corporate clients." },
];

export default function AboutPage() {
  return (
    <main className="bg-slate-50 text-slate-950 dark:bg-slate-900 dark:text-slate-100">
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_0.9fr] lg:items-start">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">About BintangChip</p>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              Trusted semiconductor sourcing built for modern manufacturing.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              BintangChip specializes in providing premium semiconductor components and electronic parts distribution for clients who require fast delivery, market insight, and reliable service across Indonesia and the region.
            </p>
          </div>
          <div className="space-y-8 rounded-4xl border border-slate-200/80 bg-white/90 p-8 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Vision</p>
              <p className="mt-3 text-base leading-7 text-slate-700 dark:text-slate-300">
                To be the preferred semiconductor partner for companies demanding agility, trust, and high-quality components.
              </p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Mission</p>
              <p className="mt-3 text-base leading-7 text-slate-700 dark:text-slate-300">
                Deliver curated semiconductor solutions, expert sourcing support, and reliable logistics with a modern, customer-first approach.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {values.map((item) => (
            <Card key={item.title} title={item.title} description={item.description} icon={item.icon} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28 lg:px-8">
        <div className="rounded-4xl border border-slate-200/80 bg-white/90 p-10 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Company timeline</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Milestones that shaped our growth</h2>
          </div>
          <div className="space-y-6">
            {timeline.map((item) => (
              <div key={item.year} className="flex flex-col gap-3 rounded-3xl border border-slate-200/80 bg-slate-50/90 p-6 dark:border-slate-700 dark:bg-slate-800/80">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-600 dark:text-slate-400">{item.year}</p>
                <p className="text-base leading-7 text-slate-700 dark:text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
