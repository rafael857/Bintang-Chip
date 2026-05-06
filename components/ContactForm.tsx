"use client";

import { type FormEvent, useState } from "react";

const initialForm = {
  name: "",
  email: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const updateField = (field: keyof typeof initialForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const validate = () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFeedback("Please complete all fields before sending.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFeedback("Please enter a valid email address.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error ?? "Unable to send message.");
      }

      setStatus("success");
      setFeedback("Thanks for reaching out! Our team will contact you soon.");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Submission failed. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-4xl border border-slate-200/80 bg-white/90 p-7 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900/95">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium text-slate-900 dark:text-white">
          Name
        </label>
        <input
          id="name"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          className="w-full rounded-3xl border border-slate-200/90 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-slate-600 dark:focus:ring-slate-800"
          placeholder="Your name"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-slate-900 dark:text-white">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          className="w-full rounded-3xl border border-slate-200/90 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-slate-600 dark:focus:ring-slate-800"
          placeholder="Your email"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-slate-900 dark:text-white">
          Message
        </label>
        <textarea
          id="message"
          rows={6}
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="w-full rounded-3xl border border-slate-200/90 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-slate-600 dark:focus:ring-slate-800"
          placeholder="Tell us about your project needs"
        />
      </div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">Free consultation on semiconductor sourcing.</p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>
      </div>
      {feedback ? (
        <p className={`rounded-2xl px-4 py-3 text-sm ${status === "success" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200" : "bg-rose-100 text-rose-800 dark:bg-rose-900/20 dark:text-rose-200"}`}>
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
