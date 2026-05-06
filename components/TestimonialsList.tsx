"use client";

import { useEffect, useState } from "react";
import { Loader2, Star } from "lucide-react";

type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
};

export default function TestimonialsList() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTestimonials() {
      try {
        const response = await fetch("/api/testimonials");
        const data = await response.json();
        setTestimonials(data.testimonials ?? []);
      } catch {
        setTestimonials([]);
      } finally {
        setLoading(false);
      }
    }

    loadTestimonials();
  }, []);

  return (
    <div className="rounded-4xl border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Reviews</p>
          <p className="text-2xl font-semibold text-slate-950 dark:text-slate-50">Customer Feedback</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
          <Star size={18} className="text-amber-500" />
          4.4 / 5
        </div>
      </div>
      {loading ? (
        <div className="flex items-center justify-center py-16 text-slate-500">
          <Loader2 className="mr-3 h-5 w-5 animate-spin" /> Loading reviews...
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {testimonials.map((item) => (
            <article key={item.id} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/80">
              <p className="mb-4 text-sm leading-7 text-slate-700 dark:text-slate-300">“{item.quote}”</p>
              <div className="flex items-center justify-between gap-4 text-sm">
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">{item.author}</p>
                  <p className="text-slate-500 dark:text-slate-400">{item.role}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {item.rating.toFixed(1)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
