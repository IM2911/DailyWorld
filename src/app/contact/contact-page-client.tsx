"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/seo";

export function ContactPageClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    reason: "Suggestion",
    message: "",
    honeypot: "", // anti-spam hidden field
  });

  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message: string;
  }>({
    type: "idle",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "submitting", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          type: "success",
          message: data.message || "Thank you! Your message has been sent.",
        });
        setFormData({
          name: "",
          email: "",
          reason: "Suggestion",
          message: "",
          honeypot: "",
        });
      } else {
        setStatus({
          type: "error",
          message: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: "Failed to connect to the server. Please check your internet connection.",
      });
    }
  };

  return (
    <div className="container-page dw-enter py-12 max-w-3xl mx-auto">
      <div className="mb-8">
        <span className="eyebrow text-brand-600 font-semibold tracking-wide uppercase text-xs">
          Get in touch
        </span>
        <h1 className="mb-4 mt-2 text-4xl font-normal text-slate-900 md:text-5xl dark:text-slate-50">
          Contact Us
        </h1>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Have feedback, questions, or suggestions? Fill out the form below
          {CONTACT_EMAIL && (
            <>
              {" "}or email us directly at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-brand-600 dark:text-brand-400 font-medium underline"
              >
                {CONTACT_EMAIL}
              </a>
            </>
          )}
          . We look forward to hearing from you!
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 md:p-8 shadow-sm">
        {status.type === "success" && (
          <div className="mb-6 p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <h3 className="font-semibold text-sm">Message Sent</h3>
              <p className="text-sm mt-0.5">{status.message}</p>
            </div>
          </div>
        )}

        {status.type === "error" && (
          <div className="mb-6 p-4 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5 text-rose-600 dark:text-rose-400 shrink-0" />
            <div>
              <h3 className="font-semibold text-sm">Error Sending Message</h3>
              <p className="text-sm mt-0.5">{status.message}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Honeypot field for anti-spam */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="honeypot">Leave this blank</label>
            <input
              type="text"
              id="honeypot"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
              >
                Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
              >
                Email <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reason"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
            >
              Reason <span className="text-rose-500">*</span>
            </label>
            <select
              id="reason"
              name="reason"
              required
              value={formData.reason}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
            >
              <option value="Suggestion">Suggestion</option>
              <option value="Complaint">Complaint</option>
              <option value="Bug Report">Bug Report</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
            >
              Message <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="How can we help you?"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
            />
          </div>

          <button
            type="submit"
            disabled={status.type === "submitting"}
            className="w-full sm:w-auto px-6 py-3 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-medium rounded-lg shadow-sm transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status.type === "submitting" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>

      <section className="mt-12 space-y-8 text-slate-600 dark:text-slate-300 leading-relaxed">
        <div>
          <h2 className="mb-3 text-2xl font-normal text-slate-900 dark:text-slate-50">
            What to include
          </h2>
          <p>
            The quickest messages to answer tell us exactly what you saw. If a calculator result looks wrong, please include:
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-6">
            <li>the name of the calculator or guide, or its address;</li>
            <li>the values you entered: watts, hours a day, days a month and your price per kWh;</li>
            <li>the result you got and the result you expected, with where your figure comes from (a bill, a meter reading, a plug-in energy monitor);</li>
            <li>for display problems, your device and browser.</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-normal text-slate-900 dark:text-slate-50">
            When we reply
          </h2>
          <p>
            DailyWorld is a small independent project, so replies usually take a few working days. Corrections to a calculation or a guide are checked against the formula and its sources first; when you are right, we fix the page and update its date.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-normal text-slate-900 dark:text-slate-50">
            Before you write
          </h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>
              Not sure how a result is worked out? Every calculator shows its formula, and our{" "}
              <a href="/guides/kwh-explained-a-complete-guide" className="text-brand-600 dark:text-brand-400 underline">guide to kilowatt-hours</a>{" "}
              explains the maths step by step.
            </li>
            <li>
              Questions about your own bill or tariff are best answered by your electricity supplier, who can see your account. Our{" "}
              <a href="/guides/how-to-read-your-electricity-meter" className="text-brand-600 dark:text-brand-400 underline">meter-reading guide</a>{" "}
              helps you check the numbers yourself.
            </li>
            <li>
              We cannot give electrical installation or safety advice for a specific home. For wiring, appliances that trip breakers or anything that smells of burning, contact a qualified electrician.
            </li>
            <li>
              How we handle the details you send is explained in our{" "}
              <a href="/privacy-policy" className="text-brand-600 dark:text-brand-400 underline">privacy policy</a>.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
