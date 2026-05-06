import { Metadata } from "next";
import Card from "@/components/Card";
import { Cpu, Package, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Services | BintangChip",
  description: "Explore BintangChip's semiconductor supply, parts distribution, and sourcing consultation services.",
};

const services = [
  {
    title: "Semiconductor Components Supply",
    description: "Access a curated portfolio of ICs, transistors, memory modules, and discrete components from trusted brands.",
    icon: <Cpu size={24} />,
  },
  {
    title: "Electronic Parts Distribution",
    description: "We manage inventory, procurement, and logistics for a wide range of electronic parts and assemblies.",
    icon: <Package size={24} />,
  },
  {
    title: "Consultation & Sourcing",
    description: "Receive expert guidance for product selection, vendor validation, and efficient sourcing strategies.",
    icon: <Search size={24} />,
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-1500">
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-3xl space-y-6">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Our services</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            End-to-end semiconductor supply and consultation for modern operations.
          </h1>
          <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
            From component procurement to sourcing strategies, BintangChip helps teams shorten delivery cycles and secure premium semiconductor inventory.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-28 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} title={service.title} description={service.description} icon={service.icon} />
          ))}
        </div>
      </section>
    </main>
  );
}
