import { companyInfo } from "@/lib/data";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/20 bg-slate-950 py-10 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 sm:flex-row sm:justify-between lg:px-8">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">{companyInfo.name}</p>
          <p className="max-w-md text-sm leading-6 text-slate-400">
            {companyInfo.name} provides premium semiconductor sourcing, distribution, and consultation services for modern industry, with trusted quality and fast delivery.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-slate-400 sm:grid-cols-2">
          <div>
            <p className="font-semibold text-white">Address</p>
            <p>{companyInfo.address}</p>
          </div>
          <div>
            <p className="font-semibold text-white">Contact</p>
            <p>{companyInfo.phone}</p>
            <Link href={`https://wa.me/${companyInfo.whatsapp}`} target="_blank" className="text-cyan-300 hover:text-cyan-200">
              WhatsApp Chat
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
      </div>
    </footer>
  );
}
