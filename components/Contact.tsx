"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Instagram, Linkedin, Figma, Mail } from "lucide-react";
import { fadeUp } from "@/lib/animations";

type Toast = { type: "success" | "error"; msg: string } | null;

export default function Contact() {
  const headRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [toast, setToast] = useState<Toast>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fadeUp(headRef.current, { trigger: headRef.current });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(id);
  }, [toast]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setToast({
        type: "error",
        msg: "Email service not configured. Set env vars.",
      });
      return;
    }

    setSubmitting(true);
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey,
      });
      setToast({ type: "success", msg: "Message sent. We'll be in touch." });
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      setToast({
        type: "error",
        msg: "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/5 px-6 py-28 md:px-10 md:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(200,255,0,0.35) 0%, rgba(200,255,0,0) 60%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-16 md:grid-cols-12 md:gap-20">
        <div ref={headRef} className="md:col-span-7">
          <div className="h-eyebrow mb-4 text-[#f0ede8]/60">
            <span className="mr-3 inline-block h-px w-8 bg-[#c8ff00] align-middle" />
            Contact
          </div>
          <h2 className="h-section font-display mb-10">
            Ready to move your brand?
          </h2>

          <form
            ref={formRef}
            onSubmit={onSubmit}
            className="space-y-6 max-w-xl"
          >
            <Field label="Name" name="from_name" required />
            <Field label="Email" name="from_email" type="email" required />

            <div>
              <label className="h-eyebrow mb-3 block text-[#f0ede8]/60">
                Project Type
              </label>
              <select
                name="project_type"
                required
                data-cursor="hover"
                className="w-full border-b border-white/20 bg-transparent py-3 text-base text-[#f0ede8] outline-none transition focus:border-[#c8ff00]"
              >
                <option value="" className="bg-[#0a0a0a]">
                  Select a category
                </option>
                <option className="bg-[#0a0a0a]">Brand Motion</option>
                <option className="bg-[#0a0a0a]">Product CGI</option>
                <option className="bg-[#0a0a0a]">UI Animation</option>
                <option className="bg-[#0a0a0a]">Explainer Film</option>
                <option className="bg-[#0a0a0a]">Other</option>
              </select>
            </div>

            <div>
              <label className="h-eyebrow mb-3 block text-[#f0ede8]/60">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={4}
                className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-base text-[#f0ede8] outline-none transition focus:border-[#c8ff00]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              data-cursor="hover"
              className="group inline-flex items-center gap-3 rounded-full bg-[#c8ff00] px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-[#0a0a0a] transition hover:bg-[#d9ff3c] disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        <aside className="md:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-[#0c0c0c] p-8 md:p-10">
            <div className="h-eyebrow mb-6 text-[#f0ede8]/60">
              Direct Line
            </div>
            <a
              href="mailto:hello@studio.com"
              data-cursor="hover"
              className="group inline-flex items-center gap-3 font-display text-2xl font-medium transition hover:text-[#c8ff00] md:text-3xl"
            >
              <Mail size={22} />
              hello@studio.com
            </a>

            <div className="mt-10 border-t border-white/10 pt-8">
              <div className="h-eyebrow mb-4 text-[#f0ede8]/60">Elsewhere</div>
              <div className="flex items-center gap-4">
                {[
                  { Icon: Figma, label: "Behance", href: "#" },
                  { Icon: Instagram, label: "Instagram", href: "#" },
                  { Icon: Linkedin, label: "LinkedIn", href: "#" },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    data-cursor="hover"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:border-[#c8ff00] hover:text-[#c8ff00]"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-8 text-sm text-[#f0ede8]/60">
              We typically reply within 24 hours, Monday to Friday.
            </div>
          </div>
        </aside>
      </div>

      {/* Toast */}
      <div
        className={`fixed bottom-8 left-1/2 z-[80] -translate-x-1/2 transition-all duration-500 ${
          toast
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {toast && (
          <div
            className={`rounded-full border px-6 py-3 text-sm backdrop-blur-md ${
              toast.type === "success"
                ? "border-[#c8ff00]/60 bg-[#c8ff00]/10 text-[#c8ff00]"
                : "border-red-400/60 bg-red-500/10 text-red-300"
            }`}
          >
            {toast.msg}
          </div>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="h-eyebrow mb-3 block text-[#f0ede8]/60">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full border-b border-white/20 bg-transparent py-3 text-base text-[#f0ede8] outline-none transition focus:border-[#c8ff00]"
      />
    </div>
  );
}
