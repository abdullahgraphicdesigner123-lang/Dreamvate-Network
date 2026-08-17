import { FormEvent, useState } from "react";
import { ArrowUpRight } from "./Icons";

const services = [
  "Social Media Management",
  "Graphic Design",
  "Meta Ads",
  "Google Ads",
  "SEO",
  "Website Design",
  "Shopify Store Design",
  "Video Editing",
  "Content Creation",
];

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ type: "success" | "error"; message: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setResult(null);
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || "We could not send your inquiry.");
      form.reset();
      setResult({ type: "success", message: "Thanks—your inquiry is with our team. We will be in touch shortly." });
    } catch (error) {
      setResult({ type: "error", message: error instanceof Error ? error.message : "Please try again in a moment." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative mx-auto mt-14 max-w-3xl text-left" aria-label="Start a project inquiry">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-mist">Full name</span>
          <input required name="full_name" autoComplete="name" className="w-full rounded-2xl border border-white/10 bg-navy-950/50 px-4 py-3.5 text-sm text-snow outline-none transition placeholder:text-mist/60 focus:border-blue-400/70" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-mist">Email</span>
          <input required type="email" name="email" autoComplete="email" className="w-full rounded-2xl border border-white/10 bg-navy-950/50 px-4 py-3.5 text-sm text-snow outline-none transition placeholder:text-mist/60 focus:border-blue-400/70" placeholder="you@company.com" />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-mist">Phone</span>
          <input name="phone" autoComplete="tel" className="w-full rounded-2xl border border-white/10 bg-navy-950/50 px-4 py-3.5 text-sm text-snow outline-none transition placeholder:text-mist/60 focus:border-blue-400/70" placeholder="+92 ..." />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-mist">Company</span>
          <input name="company" autoComplete="organization" className="w-full rounded-2xl border border-white/10 bg-navy-950/50 px-4 py-3.5 text-sm text-snow outline-none transition placeholder:text-mist/60 focus:border-blue-400/70" placeholder="Company name" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-mist">Service</span>
          <select name="selected_service" defaultValue="" className="w-full rounded-2xl border border-white/10 bg-navy-950/50 px-4 py-3.5 text-sm text-snow outline-none transition focus:border-blue-400/70">
            <option value="" className="bg-navy-900">Select a service</option>
            {services.map((service) => <option key={service} value={service} className="bg-navy-900">{service}</option>)}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-mist">Project brief</span>
          <textarea required name="message" rows={5} className="w-full resize-y rounded-2xl border border-white/10 bg-navy-950/50 px-4 py-3.5 text-sm text-snow outline-none transition placeholder:text-mist/60 focus:border-blue-400/70" placeholder="Tell us what you want to build..." />
        </label>
        <input aria-hidden="true" tabIndex={-1} autoComplete="off" name="website" className="absolute -left-[9999px] h-px w-px opacity-0" />
      </div>
      <div className="mt-5 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={isSubmitting} className="btn-primary px-7 py-3.5 text-sm disabled:cursor-not-allowed disabled:opacity-60">
          {isSubmitting ? "Sending..." : "Send inquiry"}
          <ArrowUpRight className="h-4 w-4" />
        </button>
        {result && <p role="status" className={`max-w-md text-sm ${result.type === "success" ? "text-blue-300" : "text-red-300"}`}>{result.message}</p>}
      </div>
    </form>
  );
}
