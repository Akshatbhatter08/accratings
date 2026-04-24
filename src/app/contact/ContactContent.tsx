"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";

export function ContactContent() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 md:py-32">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <FadeIn direction="right">
              <h2 className="text-2xl font-bold mb-8">Contact Information</h2>

              <div className="space-y-6 mb-10">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--text-muted)] mb-1">
                      Phone
                    </p>
                    <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {siteConfig.contact.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--text-muted)] mb-1">
                      Email
                    </p>
                    <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--text-muted)] mb-1">
                      Office
                    </p>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      ACC Rating and Credit Advisors Pvt. Ltd.
                      <br />
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--accent-muted)] text-[var(--accent)] flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-[var(--text-muted)] mb-1">
                      Business Hours
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {siteConfig.contact.hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div>
                <p className="text-sm text-[var(--text-muted)] mb-3">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {[
                    { text: "Li", href: siteConfig.social.linkedin, label: "LinkedIn" },
                    { text: "Fb", href: siteConfig.social.facebook, label: "Facebook" },
                    { text: "X", href: siteConfig.social.twitter, label: "Twitter" },
                  ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 flex items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent-muted)] transition-all text-xs font-bold"
                        aria-label={s.label}
                      >
                        {s.text}
                      </a>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <FadeIn direction="left" delay={0.15}>
              <div className="p-8 md:p-10 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]">
                <h2 className="text-2xl font-bold mb-2">Send a Message</h2>
                <p className="text-sm text-[var(--text-muted)] mb-8">
                  Fill out the form below and we&apos;ll get back to you within one
                  business day.
                </p>

                {submitted ? (
                  <div className="text-center py-16">
                    <CheckCircle2 className="w-16 h-16 text-[var(--accent)] mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-[var(--text-secondary)]">
                      Thank you for reaching out. We&apos;ll contact you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your name"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                          Company Name
                        </label>
                        <input
                          type="text"
                          placeholder="Your company"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        How can we help? *
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell us about your requirements..."
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-shine w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-[var(--accent)] text-[var(--bg-primary)] font-semibold rounded-xl hover:bg-[var(--accent-hover)] transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
