import { ReactNode } from "react";

interface CardProps {
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
}

export default function Card({ title, description, icon, className = "" }: CardProps) {
  return (
    <div className={`rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800/95 ${className}`}>
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
        {icon}
      </div>
      <h3 className="mb-3 text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  );
}
