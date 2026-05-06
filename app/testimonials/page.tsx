import { Metadata } from "next";
import TestimonialsList from "@/components/TestimonialsList";

export const metadata: Metadata = {
  title: "Testimonials | BintangChip",
  description: "Read customer reviews and ratings for BintangChip's semiconductor sourcing services.",
};

export default function TestimonialsPage() {
  return (
    <main className="bg-slate-50 text-slate-950 dark:bg-slate-900 dark:text-slate-100">
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_0.7fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Client feedback</p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              Verified ratings from trusted partners.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              See how our semiconductor supply and sourcing services deliver quality, speed, and confidence for procurement teams across Jakarta and beyond.
            </p>
            <div className="flex flex-wrap items-center gap-4 rounded-3xl bg-white/90 px-6 py-5 shadow-xl shadow-slate-900/5 dark:bg-slate-900/95">
              <div className="rounded-3xl bg-slate-950 px-4 py-3 text-white dark:bg-white dark:text-slate-950">
                4.4
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Average rating</p>
                <p className="font-semibold text-slate-900 dark:text-white">205 verified reviews</p>
              </div>
            </div>
          </div>
          <div>
            <TestimonialsList />
          </div>
        </div>
      </section>
    </main>
  );
}
