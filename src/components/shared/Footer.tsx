import Link from "next/link";
import Logo from "./Logo";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-mist";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Find Trains", href: "/trains" },
  { label: "Routes", href: "/routes" },
  { label: "My Bookings", href: "/bookings" },
] as const;

const SUPPORT_LINKS = [
  { label: "Help Center", href: "/help" },
  { label: "FAQs", href: "/faq" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Contact Us", href: "/contact" },
] as const;

function ColumnHeading({ children }: { children: string }) {
  return (
    <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
      <span aria-hidden="true" className="h-px w-4 bg-brand/50" />
      {children}
    </h2>
  );
}

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm text-slate-600 transition-colors duration-200 hover:text-brand-dark ${FOCUS_RING}`}
    >
      <span
        aria-hidden="true"
        className="h-px w-3 rounded-full bg-slate-300 transition-all duration-200 group-hover:w-4 group-hover:bg-brand"
      />
      {children}
    </Link>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.87.24-1.46 1.49-1.46H16.6V4.4c-.28-.04-1.25-.12-2.37-.12-2.35 0-3.96 1.43-3.96 4.07v2.15H7.7v3h2.57V21h3.23Z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.6 3h3l-6.55 7.49L21.6 21h-5.68l-4.45-5.82L6.35 21H3.34l7.02-8.02L2.9 3h5.82l4.02 5.32L17.6 3Zm-1 16.27h1.66L7.98 4.64H6.2l10.4 14.63Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="4.5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16.9" cy="7.1" r="1.05" fill="currentColor" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 4.5h3l1.5 4-2 1.4a12.5 12.5 0 0 0 7.1 7.1l1.4-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 3 5.6 1.5 1.5 0 0 1 4.5 4.5Z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.8 7 8.2 5.8L20.2 7" />
    </svg>
  );
}

const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/nextrail", Icon: FacebookIcon },
  { label: "X", href: "https://x.com/nextrail", Icon: XIcon },
  { label: "Instagram", href: "https://www.instagram.com/nextrail", Icon: InstagramIcon },
  { label: "YouTube", href: "https://www.youtube.com/@nextrail", Icon: YoutubeIcon },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200/70 bg-brand-mist">
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-brand-dark via-brand to-[#11a575]"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo markId="nextrail-mark-footer" />
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-500">
              Book Bangladesh railway tickets the easy way — compare trains,
              choose your seat, and travel with confidence from Dhaka to
              Chattogram, Sylhet, Khulna, and beyond.
            </p>

            <ul className="mt-6 flex items-center gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`NextRail on ${label}`}
                    className={`inline-flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-brand-soft hover:text-brand-dark ${FOCUS_RING}`}
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Quick links" className="lg:col-span-2">
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="mt-4 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Passenger support" className="lg:col-span-2">
            <ColumnHeading>Support</ColumnHeading>
            <ul className="mt-4 space-y-3">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sm:col-span-2 lg:col-span-3">
            <ColumnHeading>Get in touch</ColumnHeading>
            <address className="mt-4 not-italic">
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand">
                    <MapPinIcon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Visit
                    </p>
                    <p className="mt-0.5 text-sm leading-6 text-slate-600">
                      Kamalapur Railway Station
                      <br />
                      Dhaka 1229, Bangladesh
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand">
                    <PhoneIcon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Call
                    </p>
                    <a
                      href="tel:+8809612345678"
                      className={`mt-0.5 inline-block text-sm leading-6 text-slate-600 transition-colors duration-200 hover:text-brand-dark ${FOCUS_RING}`}
                    >
                      +880 9612 345 678
                    </a>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand">
                    <MailIcon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Email
                    </p>
                    <a
                      href="mailto:support@nextrail.com.bd"
                      className={`mt-0.5 inline-block break-all text-sm leading-6 text-slate-600 transition-colors duration-200 hover:text-brand-dark ${FOCUS_RING}`}
                    >
                      support@nextrail.com.bd
                    </a>
                  </div>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 sm:mt-14 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {year} NextRail. All rights reserved.
          </p>
          <ul className="flex items-center gap-5 text-xs">
            <li>
              <Link
                href="/terms"
                className={`text-slate-500 transition-colors duration-200 hover:text-brand-dark ${FOCUS_RING}`}
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className={`text-slate-500 transition-colors duration-200 hover:text-brand-dark ${FOCUS_RING}`}
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
