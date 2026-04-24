import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] mt-24 mb-12 md:mt-32 md:mb-16">
      {/* Gradient accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/30 to-transparent" />

      <div className="container-custom pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <Image
                src={siteConfig.logo}
                alt={siteConfig.name}
                width={150}
                height={42}
                className="h-9 w-auto"
                unoptimized
              />
            </Link>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
              Premier credit rating advisory firm delivering customized
              solutions across industries since 2013.
            </p>
            <div className="flex gap-3">
              {[
                { label: "Li", href: siteConfig.social.linkedin, name: "LinkedIn" },
                { label: "Fb", href: siteConfig.social.facebook, name: "Facebook" },
                { label: "X", href: siteConfig.social.twitter, name: "Twitter" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent-muted)] transition-all text-xs font-bold"
                  aria-label={s.name}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {siteConfig.navigation
                .filter((item) => !item.children)
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services/corporate-finance-advisory"
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  Corporate Finance Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/services/credit-rating-advisory"
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  Credit Rating Advisory
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-start gap-3 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-start gap-3 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                {siteConfig.contact.hours}
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} ACC Rating and Credit Advisors Private Limited. All rights reserved.
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Ahmedabad, Gujarat, India
          </p>
        </div>
      </div>
    </footer>
  );
}
