"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolio } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { References } from "@/components/sections/References";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState("");

  const directLinks = [
    {
      key: "email",
      label: "Email",
      value: portfolio.contact.email,
      copyValue: portfolio.contact.email,
      href: `mailto:${portfolio.contact.email}`,
      external: false,
      icon: Mail,
    },
    {
      key: "phone",
      label: "Phone",
      value: portfolio.contact.phoneDisplay,
      copyValue: portfolio.contact.phoneDisplay,
      href: portfolio.contact.phoneHref,
      external: false,
      icon: Phone,
    },
    {
      key: "location",
      label: "Location",
      value: portfolio.contact.location,
      copyValue: portfolio.contact.location,
      href: "https://www.google.com/maps/search/?api=1&query=Kuda+Payagala,+Kalutara",
      external: true,
      icon: MapPin,
    },
    {
      key: "marktech",
      label: "MarkTech",
      value: portfolio.contact.marktechDisplay,
      copyValue: portfolio.links.marktech,
      href: portfolio.links.marktech,
      external: true,
      icon: Globe,
    },
    {
      key: "github",
      label: "GitHub",
      value: portfolio.contact.githubDisplay,
      copyValue: portfolio.links.github,
      href: portfolio.links.github,
      external: true,
      icon: GithubIcon,
    },
  ];

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!subject.trim()) next.subject = "Please enter a subject.";
    if (message.trim().length < 10) {
      next.message = "Message must be at least 10 characters.";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim();

    if (!endpoint) {
      const mailtoSubject = encodeURIComponent(subject.trim());
      const mailtoBody = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
      );
      window.location.href = `mailto:${portfolio.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setSubmitError("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed to send message.");
      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setSubmitError("Could not send via form endpoint. Please try emailing directly.");
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Contact"
            title={
              <>
                Let&apos;s <span className="gradient-text">work together</span>
              </>
            }
            subtitle="Open to data analytics opportunities, collaborations, and web/data projects through MarkTech."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Direct links + Download CV */}
          <Reveal className="space-y-3 lg:col-span-5" delay={0.05}>
            {directLinks.map((item) => {
              const Icon = item.icon;
              const isCopied = copiedKey === item.key;

              return (
                <GlassCard
                  key={item.key}
                  hover
                  className="flex items-center justify-between gap-3 p-4"
                >
                  <a
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex min-w-0 flex-1 items-center gap-3.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-semibold text-fg">{item.value}</p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.key, item.copyValue)}
                    aria-label={`Copy ${item.label}`}
                    className="relative inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-fg/10 bg-surface-2/60 px-2.5 font-mono text-[11px] text-muted transition-colors hover:border-cyan/50 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="sr-only sm:not-sr-only">Copy</span>
                      </>
                    )}
                  </button>
                </GlassCard>
              );
            })}

            <div className="pt-2">
              <a
                href={portfolio.profile.cvPath}
                download
                className="btn-secondary w-full justify-center"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV (PDF)
              </a>
            </div>
          </Reveal>

          {/* Right: Interactive Form */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <GlassCard className="h-full p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Honeypot */}
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-fg">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-fg/15 bg-surface-2/60 px-4 py-2.5 text-sm text-fg placeholder:text-muted/70 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/40"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-fg">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-fg/15 bg-surface-2/60 px-4 py-2.5 text-sm text-fg placeholder:text-muted/70 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/40"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-fg">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                    placeholder="Project inquiry or collaboration"
                    className="w-full rounded-xl border border-fg/15 bg-surface-2/60 px-4 py-2.5 text-sm text-fg placeholder:text-muted/70 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/40"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-fg">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full resize-y rounded-xl border border-fg/15 bg-surface-2/60 px-4 py-2.5 text-sm text-fg placeholder:text-muted/70 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/40"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === "error" && submitError && (
                  <p role="alert" className="text-sm text-rose-400">
                    {submitError}
                  </p>
                )}

                {status === "success" && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Message prepared! Thank you for reaching out.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-primary w-full justify-center disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </Reveal>
        </div>

        <References />
      </div>
    </section>
  );
}
