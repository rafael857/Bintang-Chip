import { Metadata } from "next";
import Link from "next/link";
import { Cpu, Package, Search, ShieldCheck, Sparkles, Truck } from "lucide-react";
import Hero from "@/components/Hero";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "BintangChip | Leading Semiconductor Solutions",
  description:
    "BintangChip delivers trusted semiconductor components, electronic parts distribution, and fast sourcing support for modern industry.",
};

const services = [
  {
    title: "Component Supply",
    description: "High-quality semiconductor inventory for manufacturing, design teams, and procurement.",
    icon: <Cpu size={24} className="text-slate-900 dark:text-white" />,
  },
  {
    title: "Parts Distribution",
    description: "Reliable electronic parts delivery with a focus on speed, traceability, and service.",
    icon: <Package size={24} className="text-slate-900 dark:text-white" />,
  },
  {
    title: "Consultation",
    description: "Expert sourcing and component validation support for efficient product development.",
    icon: <Search size={24} className="text-slate-900 dark:text-white" />,
  },
];

const testimonials = [
  {
    quote: "Very good",
    author: "Dewi Santoso",
    role: "Procurement Manager",
  },
  {
    quote: "Interesting, comfortable",
    author: "Arif Setiawan",
    role: "Supply Chain Director",
  },
  {
    quote: "Good",
    author: "Maya Putri",
    role: "Product Engineering Lead",
  },
];

export default function Home() {
  return (
    <main className="bg-slate-50 text-slate-950 dark:bg-slate-900 dark:text-slate-100">
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Why choose us</p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Semiconductor procurement made strategic, fast, and dependable.
            </h2>
            <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              BintangChip helps businesses source high-quality chips and electronic components with strong shipping reliability, supplier trust, and expert consultation.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-4xl border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">Trusted Supplier</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Certified partners and quality checks for every component order.</p>
            </div>
            <div className="rounded-4xl border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white">
                <Sparkles size={20} />
              </div>
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">High Quality</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Premium components and careful procurement for demanding applications.</p>
            </div>
            <div className="rounded-4xl border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white">
                <Truck size={20} />
              </div>
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">Fast Delivery</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Focused logistics and reliable shipping for on-time production schedules.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Featured services</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">Solutions built around your semiconductor requirements.</h2>
            </div>
            <Link href="/services" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-blue-400 dark:text-slate-950 dark:hover:bg-slate-1500">
              View all services 
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <Card key={service.title} title={service.title} description={service.description} icon={service.icon} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="space-y-8 rounded-4xl border border-slate-200/80 bg-white/90 p-8 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_0.7fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Testimonials</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">Trusted by customers for reliable semiconductor sourcing.</h2>
            </div>
            <div className="rounded-3xl bg-slate-900 px-6 py-5 text-white shadow-xl shadow-slate-900/20 dark:bg-slate-800">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-300">Rating</p>
              <p className="mt-4 text-5xl font-semibold">4.4<span className="text-lg font-medium text-slate-300">/5</span></p>
              <p className="mt-2 text-sm text-slate-300">205 reviews</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.quote} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/80">
                <p className="text-base leading-7 text-slate-700 dark:text-slate-300">“{item.quote}”</p>
                <p className="mt-5 font-semibold text-slate-950 dark:text-white">{item.author}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28 lg:px-8">
        <div className="rounded-4xl border border-slate-200/80 bg-white/90 p-8 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Partners</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Reputable clients and supply partners.</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              Trusted across the semiconductor ecosystem
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {['MicroTech', 'NovaCircuits', 'VertexSemis', 'AtlasElectro', 'ZenithParts', 'PrimeLogic'].map((name) => (
              <div key={name} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 text-center text-sm font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
