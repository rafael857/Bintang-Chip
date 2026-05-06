import Link from "next/link";
import { ShieldCheck, Sparkles, Truck, Users2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-cyan-950 text-white">
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.28em] text-slate-200 ring-1 ring-white/10">
              Semiconductor Supplier
            </div>
            <div className="max-w-3xl space-y-6">
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Leading Semiconductor Solutions for Modern Industry
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                BintangChip delivers trusted semiconductor sourcing, high-quality electronic components, and expert consultation with fast delivery across Jakarta and the region.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400">
                  Contact Us
                </Link>
                <Link href="/services" className="inline-flex items-center justify-center rounded-full bg-blue-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                  Our Services
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-5 rounded-4xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
            <div className="rounded-[1.75rem] bg-slate-800/95 p-8 shadow-xl shadow-slate-900/20">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Trusted supplier</p>
              <p className="mt-3 text-3xl font-semibold text-white">205 reviews</p>
              <p className="mt-2 text-sm leading-7 text-slate-400">Rated 4.4 out of 5 by procurement leads and engineering teams.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-slate-800/95 p-6">
                <ShieldCheck size={24} className="text-emerald-400" />
                <p className="mt-4 text-lg font-semibold text-white">Trusted Supplier</p>
                <p className="mt-2 text-sm leading-7 text-slate-400">Verified sources, premium inventory, strong partner network.</p>
              </div>
              <div className="rounded-[1.75rem] bg-slate-800/95 p-6">
                <Sparkles size={24} className="text-emerald-400" />
                <p className="mt-4 text-lg font-semibold text-white">High Quality</p>
                <p className="mt-2 text-sm leading-7 text-slate-400">Quality-first components curated for demanding hardware teams.</p>
              </div>
              <div className="rounded-[1.75rem] bg-slate-800/95 p-6">
                <Truck size={24} className="text-emerald-400" />
                <p className="mt-4 text-lg font-semibold text-white">Fast Delivery</p>
                <p className="mt-2 text-sm leading-7 text-slate-400">Responsive logistics and rapid fulfillment for critical timelines.</p>
              </div>
              <div className="rounded-[1.75rem] bg-slate-800/95 p-6">
                <Users2 size={24} className="text-emerald-400" />
                <p className="mt-4 text-lg font-semibold text-white">Client-Centric</p>
                <p className="mt-2 text-sm leading-7 text-slate-400">A premium service experience designed for business clients.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
