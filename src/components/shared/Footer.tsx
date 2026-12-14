import Link from "next/link";
import { BrandMark } from "./Logo";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#04170f]";

const GENERAL_LINKS = [
  { label: "About Us", href: "/" },
  { label: "Contact Us", href: "/contact" },
  { label: "Help & Support", href: "/help" },
  { label: "FAQs", href: "/faq" },
] as const;

const QUICK_LINKS = [
  { label: "Find Trains", href: "/trains" },
  { label: "Book Tickets", href: "/trains" },
  { label: "My Bookings", href: "/bookings" },
  { label: "Travel Guide", href: "/routes" },
] as const;

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Cancellation Policy", href: "/refund-policy" },
] as const;

const BOTTOM_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
] as const;

const FAR_PINES = [
  [18, 0.62],
  [66, 0.5],
  [112, 0.68],
  [158, 0.55],
  [204, 0.62],
  [262, 0.5],
  [308, 0.7],
  [354, 0.55],
  [400, 0.66],
  [446, 0.52],
  [492, 0.7],
  [538, 0.58],
  [584, 0.5],
  [630, 0.66],
  [676, 0.55],
  [722, 0.7],
  [782, 0.55],
  [828, 0.65],
  [874, 0.52],
  [920, 0.68],
  [966, 0.56],
  [1012, 0.7],
  [1058, 0.55],
  [1104, 0.64],
  [1150, 0.5],
  [1196, 0.68],
  [1242, 0.56],
  [1288, 0.7],
  [1334, 0.54],
  [1380, 0.66],
  [1426, 0.55],
] as const;

const MID_PINES = [
  [-18, 0.9],
  [32, 0.8],
  [82, 1],
  [132, 0.85],
  [182, 0.95],
  [232, 0.8],
  [282, 1],
  [332, 0.9],
  [382, 0.82],
  [432, 0.98],
  [482, 0.85],
  [532, 1.02],
  [582, 0.88],
  [632, 0.95],
  [682, 0.82],
  [732, 0.9],
  [792, 0.85],
  [842, 0.98],
  [892, 0.86],
  [942, 1],
  [992, 0.88],
  [1042, 1.02],
  [1092, 0.9],
  [1142, 0.98],
  [1192, 0.86],
  [1242, 1],
  [1292, 0.88],
  [1342, 1.02],
  [1392, 0.9],
  [1442, 0.85],
] as const;

const NEAR_PINES = [
  [-16, 1.5],
  [52, 1.35],
  [118, 1.55],
  [184, 1.3],
  [250, 1.5],
  [316, 1.25],
  [694, 1.15],
  [756, 1.3],
  [1236, 1.35],
  [1300, 1.5],
  [1364, 1.3],
  [1428, 1.5],
] as const;

function ColumnHeading({ children }: { children: string }) {
  return (
    <div className="relative border-b border-white/15 pb-3">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
        {children}
      </h2>
      <span
        aria-hidden="true"
        className="absolute -bottom-px left-0 h-px w-7 bg-[#F59E0B]"
      />
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex text-[13.5px] leading-6 text-emerald-50/70 transition-colors duration-200 hover:text-white hover:underline hover:decoration-[#F59E0B]/70 hover:underline-offset-4 ${FOCUS_RING}`}
    >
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

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6.94 5.5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.4 8.98h3.1V21H3.4V8.98Zm5.16 0h2.97v1.64h.04c.41-.78 1.43-1.6 2.94-1.6 3.15 0 3.73 2.07 3.73 4.76V21h-3.1v-6.4c0-1.53-.03-3.5-2.13-3.5-2.13 0-2.46 1.66-2.46 3.39V21H8.56V8.98Z" />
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
  { label: "Instagram", href: "https://www.instagram.com/nextrail", Icon: InstagramIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nextrail", Icon: LinkedinIcon },
  { label: "YouTube", href: "https://www.youtube.com/@nextrail", Icon: YoutubeIcon },
] as const;

const BADGE_CLASS =
  "inline-flex h-6 min-w-[2.6rem] items-center justify-center rounded-[3px] px-2 text-[11px] leading-none";

function PaymentMethods() {
  return (
    <ul
      aria-label="Supported payment methods"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <li>
        <span
          aria-label="bKash"
          className={`${BADGE_CLASS} bg-[#E2136E] font-bold italic tracking-tight text-white`}
        >
          bKash
        </span>
      </li>
      <li>
        <span
          aria-label="Nagad"
          className={`${BADGE_CLASS} bg-[#EE1C25] font-semibold tracking-tight text-white`}
        >
          Nagad
        </span>
      </li>
      <li>
        <span
          aria-label="Visa"
          className={`${BADGE_CLASS} bg-white font-black italic tracking-[-0.03em] text-[#1A1F71]`}
        >
          VISA
        </span>
      </li>
      <li>
        <span aria-label="Mastercard" className={`${BADGE_CLASS} gap-1 bg-white`}>
          <svg viewBox="0 0 30 18" aria-hidden="true" className="h-4 w-[26px]">
            <circle cx="11" cy="9" r="7" fill="#EB001B" />
            <circle cx="19" cy="9" r="7" fill="#F79E1B" fillOpacity="0.9" />
          </svg>
        </span>
      </li>
      <li>
        <span
          aria-label="SSLCommerz"
          className={`${BADGE_CLASS} gap-1.5 border border-white/20 bg-white/[0.06] text-[10px] font-semibold uppercase tracking-[0.08em] text-emerald-50/85`}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-[#22C55E]" />
          SSLCommerz
        </span>
      </li>
    </ul>
  );
}

function RailwayScene() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
    >
      <defs>
        <linearGradient id="nr-f-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f8f1" />
          <stop offset="0.55" stopColor="#d9eadd" />
          <stop offset="1" stopColor="#abcbb7" />
        </linearGradient>
        <linearGradient id="nr-f-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b3cfc1" />
          <stop offset="1" stopColor="#7fa295" />
        </linearGradient>
        <linearGradient id="nr-f-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.32" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="nr-f-train" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a6050" />
          <stop offset="0.55" stopColor="#0d3d32" />
          <stop offset="1" stopColor="#07281f" />
        </linearGradient>
        <radialGradient id="nr-f-sun">
          <stop offset="0" stopColor="#fff5cf" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff5cf" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nr-f-cloud">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <g id="nr-f-pine">
          <path d="M0 -100 L15 -68 L7 -68 L22 -42 L11 -42 L27 -12 L6 -12 L6 -2 L-6 -2 L-6 -12 L-27 -12 L-11 -42 L-22 -42 L-7 -68 L-15 -68 Z" />
        </g>
      </defs>

      <rect width="1440" height="520" fill="url(#nr-f-sky)" />
      <circle cx="1076" cy="148" r="170" fill="url(#nr-f-sun)" />
      <circle cx="1076" cy="148" r="34" fill="#fdf6da" opacity="0.5" />

      <ellipse cx="330" cy="96" rx="260" ry="54" fill="url(#nr-f-cloud)" />
      <ellipse cx="1190" cy="74" rx="230" ry="44" fill="url(#nr-f-cloud)" />

      <path
        d="M1004 200q7-7 14 0 7-7 14 0M1042 214q6-6 12 0 6-6 12 0M962 216q5-5 10 0 5-5 10 0"
        stroke="#41675a"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.5"
      />

      <path
        d="M0 262 L96 214 L156 236 L246 168 L334 222 L428 188 L524 244 L642 178 L736 226 L844 152 L936 214 L1034 168 L1128 228 L1232 192 L1326 238 L1440 200 V520 H0 Z"
        fill="url(#nr-f-far)"
        opacity="0.65"
      />
      <rect y="236" width="1440" height="96" fill="url(#nr-f-haze)" />
      <path
        d="M0 306 L108 266 L198 290 L300 246 L402 292 L504 258 L606 302 L722 254 L824 298 L950 250 L1058 296 L1168 264 L1278 302 L1378 274 L1440 298 V520 H0 Z"
        fill="#4c8170"
        opacity="0.85"
      />

      <path
        d="M0 352 C120 332 240 344 360 352 C480 360 600 338 720 344 C840 350 960 330 1080 340 C1200 350 1320 330 1440 344 V520 H0 Z"
        fill="#2f6353"
      />

      <g fill="#2b5b49">
        {FAR_PINES.map(([x, scale]) => (
          <use
            key={`far-${x}`}
            href="#nr-f-pine"
            transform={`translate(${x} 378) scale(${scale})`}
          />
        ))}
      </g>

      <path
        d="M0 430 C160 412 320 424 480 430 C640 436 800 416 960 424 C1120 432 1280 416 1440 426 V520 H0 Z"
        fill="#143a2e"
      />

      <g fill="#1b4a3a">
        {MID_PINES.map(([x, scale]) => (
          <use
            key={`mid-${x}`}
            href="#nr-f-pine"
            transform={`translate(${x} 446) scale(${scale})`}
          />
        ))}
      </g>

      <path
        d="M0 486 C180 470 360 482 540 488 C720 494 900 476 1080 484 C1240 491 1360 482 1440 488 V520 H0 Z"
        fill="#0a2a20"
      />

      <path d="M372 520 L758 364 L766 364 L632 520 Z" fill="#071f17" opacity="0.85" />
      {Array.from({ length: 9 }, (_, i) => {
        const y = 508 - i * 17;
        const f = (520 - y) / 156;
        const x1 = 372 + (758 - 372) * f;
        const x2 = 632 + (766 - 632) * f;
        return (
          <path
            key={`sleeper-${y}`}
            d={`M${x1.toFixed(1)} ${y} H${x2.toFixed(1)}`}
            stroke="#1d4436"
            strokeWidth={3.2 - i * 0.2}
          />
        );
      })}
      <path d="M372 520 L758 364" stroke="#93ac9e" strokeWidth="2.2" opacity="0.4" />
      <path d="M632 520 L766 364" stroke="#93ac9e" strokeWidth="2.2" opacity="0.4" />

      <g>
        <path d="M646 368 L700 330 L754 368 Z" fill="#123c2e" />
        <path d="M674 368 V344" stroke="#0a261c" strokeWidth="2" />
        <path d="M728 368 V344" stroke="#0a261c" strokeWidth="2" />
        <rect x="662" y="344" width="80" height="24" fill="#0b2b20" />
        <rect x="676" y="350" width="7" height="9" fill="#FCD34D" opacity="0.85" />
        <rect x="688" y="350" width="7" height="9" fill="#FCD34D" opacity="0.6" />
        <path d="M640 368 H760" stroke="#0a261c" strokeWidth="2.5" />
        <circle cx="748" cy="340" r="2.6" fill="#FDE68A" opacity="0.9" />
        <circle cx="748" cy="340" r="9" fill="#FDE68A" opacity="0.12" />
      </g>

      <g>
        <path d="M786 378 V302" stroke="#0a241b" strokeWidth="3" />
        <rect
          x="779"
          y="284"
          width="14"
          height="35"
          rx="3"
          fill="#0a241b"
          stroke="#38614f"
          strokeWidth="1.2"
        />
        <circle cx="786" cy="293" r="2.8" fill="#ef4444" opacity="0.32" />
        <circle cx="786" cy="302" r="2.8" fill="#F59E0B" opacity="0.32" />
        <circle cx="786" cy="311" r="8" fill="#4ADE80" opacity="0.16" />
        <circle cx="786" cy="311" r="3.1" fill="#4ADE80" />
      </g>

      <g>
        <ellipse cx="1026" cy="379" rx="206" ry="7" fill="#03120c" opacity="0.5" />
        <path d="M816 378 H1268" stroke="#749486" strokeWidth="2" opacity="0.3" />
        <path d="M838 336 L706 322 L706 350 Z" fill="#FDE68A" opacity="0.07" />
        <path
          d="M850 306 H1198 A12 12 0 0 1 1210 318 V360 A12 12 0 0 1 1198 372 H864 L836 356 V322 Z"
          fill="url(#nr-f-train)"
        />
        <path
          d="M852 306 H1198 A12 12 0 0 1 1210 312 V316 H848 A10 10 0 0 1 852 306 Z"
          fill="#1c5a48"
          opacity="0.9"
        />
        <rect x="846" y="341" width="362" height="2.6" fill="#F59E0B" opacity="0.85" />
        <path d="M858 314 H882 V330 H858 Z" fill="#FCE7A6" opacity="0.9" />
        {[892, 926, 960, 994, 1028, 1062, 1096, 1130, 1164].map((x) => (
          <rect
            key={`window-${x}`}
            x={x}
            y="316"
            width="24"
            height="15"
            rx="2.5"
            fill="#FCE7A6"
            opacity="0.88"
          />
        ))}
        <rect x="1196" y="316" width="8" height="15" rx="2" fill="#FCE7A6" opacity="0.7" />
        <circle cx="840" cy="336" r="10" fill="#FDE68A" opacity="0.2" />
        <circle cx="840" cy="336" r="3.4" fill="#FFF7D6" />
        <circle cx="1206" cy="350" r="2.4" fill="#EF4444" opacity="0.9" />
        {[892, 948, 1108, 1164].map((cx) => (
          <circle
            key={`wheel-${cx}`}
            cx={cx}
            cy="372"
            r="7"
            fill="#04150f"
            stroke="#41685b"
            strokeWidth="1.4"
          />
        ))}
        <path
          d="M1218 322 H1276M1232 342 H1296M1216 360 H1262"
          stroke="#dcebe0"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.2"
        />
      </g>

      <g fill="#0c2f24">
        {NEAR_PINES.map(([x, scale]) => (
          <use
            key={`near-${x}`}
            href="#nr-f-pine"
            transform={`translate(${x} 528) scale(${scale})`}
          />
        ))}
      </g>
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#04170f] text-emerald-50">
      <div className="relative overflow-hidden bg-[#04170f]">
        <div aria-hidden="true" className="relative h-[240px] sm:h-[320px] lg:h-[400px]">
          <RailwayScene />
          <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#04170f] via-[#04170f]/55 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto -mt-14 max-w-7xl px-4 pb-10 sm:-mt-20 sm:px-6 lg:-mt-24 lg:px-8 lg:pb-14">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-12 lg:gap-x-6">
            <nav aria-label="General links" className="lg:col-span-2">
              <ColumnHeading>General</ColumnHeading>
              <ul className="mt-4 space-y-2.5">
                {GENERAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Quick navigation" className="lg:col-span-2">
              <ColumnHeading>Navigate</ColumnHeading>
              <ul className="mt-4 space-y-2.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal" className="lg:col-span-2">
              <ColumnHeading>Legal</ColumnHeading>
              <ul className="mt-4 space-y-2.5">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-2 sm:col-span-3 lg:col-span-3 lg:self-center lg:justify-self-center">
              <h2 className="sr-only">Follow NextRail</h2>
              <ul className="flex items-center justify-center gap-2.5 sm:gap-3">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`NextRail on ${label}`}
                      className={`inline-flex size-10 items-center justify-center rounded-full border border-white/25 text-emerald-50/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F59E0B]/70 hover:bg-white/10 hover:text-white ${FOCUS_RING}`}
                    >
                      <Icon className="size-[17px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-3 lg:col-span-3 lg:text-right">
              <Link
                href="/"
                aria-label="NextRail home"
                className={`group inline-flex items-center gap-2.5 transition-opacity duration-200 hover:opacity-90 ${FOCUS_RING}`}
              >
                <BrandMark
                  id="nextrail-footer-mark"
                  className="size-9 shadow-sm shadow-black/30 transition-transform duration-300 group-hover:-translate-y-0.5"
                />
                <span className="text-[22px] font-semibold leading-none tracking-[-0.03em] text-white">
                  Next<span className="text-[#D1FAE5]">Rail</span>
                </span>
              </Link>
              <p className="mt-3 max-w-[17rem] text-[13px] leading-6 text-emerald-50/65 lg:ml-auto">
                Your Journey, Our Priority.
              </p>

              <address className="mt-5 space-y-2.5 text-[13px] not-italic">
                <p className="flex items-start gap-2.5 text-emerald-50/65 lg:justify-end">
                  <MapPinIcon className="mt-0.5 size-4 shrink-0 text-[#F59E0B]/80" />
                  <span>
                    Kamalapur Railway Station
                    <br />
                    Dhaka 1229, Bangladesh
                  </span>
                </p>
                <p className="flex items-center gap-2.5 lg:justify-end">
                  <PhoneIcon className="size-4 shrink-0 text-[#F59E0B]/80" />
                  <a
                    href="tel:+8809612345678"
                    className={`whitespace-nowrap text-emerald-50/65 transition-colors duration-200 hover:text-white ${FOCUS_RING}`}
                  >
                    +880 9612 345 678
                  </a>
                </p>
                <p className="flex items-center gap-2.5 lg:justify-end">
                  <MailIcon className="size-4 shrink-0 text-[#F59E0B]/80" />
                  <a
                    href="mailto:support@nextrail.com.bd"
                    className={`break-all text-emerald-50/65 transition-colors duration-200 hover:text-white ${FOCUS_RING}`}
                  >
                    support@nextrail.com.bd
                  </a>
                </p>
              </address>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#030f0b]">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-6 sm:px-6 lg:flex-row lg:justify-between lg:gap-8 lg:px-8">
          <div className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-4">
            <Link
              href="/"
              aria-label="NextRail home"
              className={`inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-90 ${FOCUS_RING}`}
            >
              <BrandMark id="nextrail-footer-mark-small" className="size-7" />
              <span className="text-base font-semibold leading-none tracking-[-0.02em] text-white">
                Next<span className="text-[#D1FAE5]">Rail</span>
              </span>
            </Link>
            <span aria-hidden="true" className="hidden h-4 w-px bg-white/15 sm:block" />
            <p className="text-center text-xs text-emerald-50/50 sm:text-left">
              © {year} NextRail. All rights reserved.
            </p>
          </div>

          <nav aria-label="Legal information">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
              {BOTTOM_LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-emerald-50/60 transition-colors duration-200 hover:text-white ${FOCUS_RING}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <PaymentMethods />
        </div>
      </div>
    </footer>
  );
}
