import { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { companyInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact | BintangChip",
  description: "Contact BintangChip for semiconductor sourcing, consultation, and product support.",
};

export default function ContactPage() {
  return (
    <main className="bg-slate-50 text-slate-950 dark:bg-slate-900 dark:text-slate-100">
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.85fr] lg:items-start">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Get in touch</p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              Free consultation for your semiconductor sourcing needs.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Reach out by message or phone and our team will help you secure the right components with efficient delivery and trusted support.
            </p>
            <div className="space-y-4 rounded-4xl border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Contact details</p>
              <p className="text-base font-semibold text-slate-950 dark:text-white">Phone: {companyInfo.phone}</p>
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">Address: {companyInfo.address}</p>
              <div className="flex flex-wrap gap-3 pt-4">
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="rounded-full bg-slate-1000 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-blue-500 dark:text-slate-950 dark:hover:bg-slate-100"
                >
                  Call Us
                </a>
                <a
                  href={`https://wa.me/${companyInfo.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.85fr] lg:items-start">
          <div className="space-y-6 rounded-4xl border border-slate-200/80 bg-white/90 p-8 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Location</p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">Visit our Jakarta office or get directions to our headquarters.</h2>
            <p className="text-base leading-7 text-slate-600 dark:text-slate-300">
              Our office is located at Ad Premier Office Park near TB Simatupang, with flexible support available around the clock.
            </p>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Jl.+TB+Simatupang+5+Suite+6+Ragunan+Pasar+Minggu+Jakarta+Selatan+12550"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              Get Directions
            </a>
          </div>
          <div className="overflow-hidden rounded-4xl border border-slate-200/80 bg-slate-800/80 shadow-xl shadow-slate-900/10 dark:border-slate-700">
            <iframe
              title="BintangChip office location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.5174773419786!2d106.80443131526085!3d-6.323248062591789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f512a940e293%3A0x83ae96f12fbf0aa0!2sJl.%20TB%20Simatupang%2C%20Jakarta%20South%2C%20Indonesia!5e0!3m2!1sen!2sus!4v1700000000000"
              className="h-96 w-full border-0"
              allowFullScreen={true}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <a
        href={`https://wa.me/${companyInfo.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-2xl shadow-emerald-500/20 transition hover:bg-emerald-600"
      >
        WhatsApp
      </a>
    </main>
  );
}
