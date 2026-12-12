import type { Metadata } from "next";
import Link from "next/link";
import GoBackButton from "@/components/buttons/GoBackButton";

export const metadata: Metadata = {
  title: "Page Not Found | NextRail",
  description:
    "The station you're looking for could not be found. It seems you've taken the wrong track.",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

const SLEEPER_POSITIONS = [
  ...Array.from({ length: 16 }, (_, index) => 16 + index * 52),
  ...Array.from({ length: 9 }, (_, index) => 1002 + index * 52),
];

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M5.5 9.5V20h5v-5.5h3V20h5V9.5" />
    </svg>
  );
}

function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  );
}

function RailwayIllustration() {
  return (
    <svg
      viewBox="0 0 1440 560"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className="block h-full w-full"
    >
      <defs>
        <linearGradient id="nr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#f6fbfd" />
          <stop offset="1" stopColor="#e2f1f9" />
        </linearGradient>
        <radialGradient id="nr-sun-glow">
          <stop offset="0" stopColor="#fcd34d" stopOpacity="0.38" />
          <stop offset="1" stopColor="#fcd34d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nr-meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9f1e6" />
          <stop offset="1" stopColor="#c4e9d6" />
        </linearGradient>
      </defs>

      <rect width="1440" height="560" fill="url(#nr-sky)" />

      <circle cx="1120" cy="132" r="96" fill="url(#nr-sun-glow)" />
      <circle cx="1120" cy="132" r="44" fill="#fdf1cd" />

      <g fill="#ffffff">
        <g opacity="0.95">
          <ellipse cx="236" cy="112" rx="58" ry="20" />
          <ellipse cx="210" cy="98" rx="26" ry="20" />
          <ellipse cx="248" cy="90" rx="32" ry="24" />
          <ellipse cx="278" cy="104" rx="22" ry="16" />
        </g>
        <g opacity="0.9">
          <ellipse cx="866" cy="84" rx="48" ry="17" />
          <ellipse cx="844" cy="73" rx="21" ry="16" />
          <ellipse cx="876" cy="68" rx="26" ry="19" />
        </g>
      </g>

      <g
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.55"
      >
        <path d="M742 158c6-6 12-6 18 0" />
        <path d="M782 176c5-5 10-5 15 0" />
      </g>

      <path
        d="M0 356C96 332 172 320 260 330C348 340 404 316 492 312C580 308 628 338 716 342C804 346 866 320 954 318C1042 316 1096 344 1184 340C1272 336 1344 316 1440 326L1440 560L0 560Z"
        fill="#e2f4ea"
      />

      <path
        d="M0 430C74 386 172 366 272 382C372 398 452 434 544 448L544 560L0 560Z"
        fill="#d3eee1"
      />
      <path
        d="M896 560L896 434C976 402 1076 388 1176 398C1276 408 1360 440 1440 442L1440 560Z"
        fill="#cdeadd"
      />

      <path
        d="M0 434C132 406 246 414 368 430C490 446 562 422 688 424C814 426 888 448 1008 444C1128 440 1206 412 1316 420C1382 424 1416 434 1440 430L1440 560L0 560Z"
        fill="url(#nr-meadow)"
      />

      <g>
        <rect x="164" y="368" width="10" height="46" rx="5" fill="#b08968" />
        <circle cx="169" cy="352" r="34" fill="#8ad9b7" />
        <circle cx="142" cy="368" r="24" fill="#7cd1ac" />
        <circle cx="196" cy="366" r="22" fill="#7cd1ac" />

        <rect x="1231" y="372" width="11" height="50" rx="5" fill="#b08968" />
        <circle cx="1237" cy="352" r="38" fill="#8ad9b7" />
        <circle cx="1204" cy="372" r="26" fill="#7cd1ac" />
        <circle cx="1268" cy="370" r="24" fill="#7cd1ac" />

        <ellipse cx="316" cy="430" rx="30" ry="14" fill="#bfe8d3" />
        <ellipse cx="1130" cy="432" rx="34" ry="15" fill="#bfe8d3" />
        <ellipse cx="1398" cy="432" rx="42" ry="18" fill="#bfe8d3" />
      </g>

      <path
        d="M0 506C120 488 244 494 388 502C532 510 626 490 782 492C938 494 1036 510 1176 504C1288 499 1370 488 1440 494L1440 560L0 560Z"
        fill="#b9e3ce"
      />

      <ellipse cx="896" cy="502" rx="78" ry="12" fill="#9fcdb7" opacity="0.5" />

      <rect x="-24" y="438" width="852" height="68" rx="18" fill="#e9e0ce" />
      <rect x="962" y="438" width="502" height="68" rx="18" fill="#e9e0ce" />

      <g fill="#d8cbb3">
        <circle cx="88" cy="470" r="2.5" />
        <circle cx="196" cy="492" r="2" />
        <circle cx="342" cy="472" r="2.5" />
        <circle cx="470" cy="494" r="2" />
        <circle cx="596" cy="466" r="2.5" />
        <circle cx="738" cy="492" r="2" />
        <circle cx="1044" cy="470" r="2.5" />
        <circle cx="1178" cy="492" r="2" />
        <circle cx="1310" cy="470" r="2.5" />
        <circle cx="1396" cy="490" r="2" />
      </g>

      <g fill="#c99e6f">
        {SLEEPER_POSITIONS.map((x) => (
          <rect key={x} x={x} y="446" width="12" height="38" rx="4" />
        ))}
        <rect
          x="806"
          y="446"
          width="12"
          height="38"
          rx="4"
          transform="rotate(20 812 465)"
        />
        <rect
          x="972"
          y="446"
          width="12"
          height="38"
          rx="4"
          transform="rotate(-18 978 465)"
        />
      </g>

      <g fill="none" strokeLinecap="round">
        <path
          d="M0 452H812c8 0 13-5 20-7"
          stroke="#5b6b7c"
          strokeWidth="6"
        />
        <path
          d="M0 476h818c7 0 11 3 16 6"
          stroke="#94a3b8"
          strokeWidth="5"
        />
        <path
          d="M970 444c8 1 14 8 22 8h448"
          stroke="#5b6b7c"
          strokeWidth="6"
        />
        <path
          d="M966 482c7-4 12-6 20-6h454"
          stroke="#94a3b8"
          strokeWidth="5"
        />
      </g>

      <g fill="#5b6b7c">
        <rect
          x="858"
          y="486"
          width="56"
          height="7"
          rx="3.5"
          transform="rotate(-10 886 489)"
        />
      </g>
      <rect
        x="912"
        y="500"
        width="38"
        height="6"
        rx="3"
        fill="#94a3b8"
        transform="rotate(6 931 503)"
      />

      <g>
        <rect x="1010" y="382" width="7" height="68" rx="3" fill="#64748b" />
        <rect x="998" y="446" width="31" height="8" rx="4" fill="#475569" />
        <rect x="998" y="348" width="31" height="46" rx="9" fill="#334155" />
        <circle cx="1013.5" cy="361" r="11" fill="#f59e0b" opacity="0.22" />
        <circle cx="1013.5" cy="361" r="6.5" fill="#f59e0b" />
        <circle cx="1013.5" cy="379" r="6.5" fill="#475569" />
      </g>

      <g>
        <rect x="404" y="332" width="156" height="16" rx="8" fill="#065f46" />
        <rect x="410" y="340" width="144" height="68" rx="16" fill="#0b8f68" />
        <rect x="426" y="356" width="28" height="24" rx="7" fill="#d1fae5" />
        <rect x="468" y="356" width="28" height="24" rx="7" fill="#d1fae5" />
        <rect x="510" y="356" width="28" height="24" rx="7" fill="#d1fae5" />
        <rect x="418" y="388" width="128" height="7" rx="3.5" fill="#f59e0b" />
        <rect x="404" y="404" width="156" height="16" rx="7" fill="#065f46" />
      </g>

      <rect x="552" y="400" width="16" height="8" rx="3" fill="#64748b" />

      <g>
        <rect x="554" y="324" width="84" height="16" rx="8" fill="#065f46" />
        <rect x="560" y="332" width="70" height="76" rx="14" fill="#087f5b" />
        <rect x="574" y="348" width="34" height="28" rx="8" fill="#d1fae5" />
        <rect x="616" y="352" width="156" height="56" rx="28" fill="#087f5b" />
        <rect x="756" y="352" width="16" height="56" rx="8" fill="#0a6f54" />
        <rect x="620" y="388" width="142" height="7" rx="3.5" fill="#f59e0b" />
        <rect x="700" y="314" width="28" height="38" rx="8" fill="#065f46" />
        <rect x="693" y="308" width="42" height="12" rx="6" fill="#065f46" />
        <circle
          cx="748"
          cy="366"
          r="9"
          fill="#fde68a"
          stroke="#f59e0b"
          strokeWidth="2.5"
        />
        <rect x="558" y="404" width="218" height="16" rx="8" fill="#065f46" />
        <rect x="770" y="400" width="16" height="16" rx="5" fill="#f59e0b" />
      </g>

      <g>
        <circle cx="440" cy="436" r="16" fill="#1e293b" />
        <circle cx="440" cy="436" r="6.5" fill="#94a3b8" />
        <circle cx="528" cy="436" r="16" fill="#1e293b" />
        <circle cx="528" cy="436" r="6.5" fill="#94a3b8" />

        <circle cx="592" cy="436" r="17" fill="#1e293b" />
        <circle cx="592" cy="436" r="7" fill="#94a3b8" />
        <circle cx="654" cy="436" r="17" fill="#1e293b" />
        <circle cx="654" cy="436" r="7" fill="#94a3b8" />
        <circle cx="716" cy="436" r="17" fill="#1e293b" />
        <circle cx="716" cy="436" r="7" fill="#94a3b8" />

        <rect x="590" y="431" width="128" height="4" rx="2" fill="#cbd5e1" />
      </g>

      <g fill="#e6eeee">
        <circle cx="715" cy="300" r="10" opacity="0.9" />
        <circle cx="728" cy="278" r="14" opacity="0.85" />
        <circle cx="746" cy="252" r="18" opacity="0.75" />
        <circle cx="768" cy="224" r="14" opacity="0.6" />
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 pb-10 pt-16 text-center sm:px-6 sm:pb-14 sm:pt-24 lg:pt-28">
        <h1 className="text-7xl font-bold leading-none tracking-[-0.04em] text-slate-800 sm:text-8xl lg:text-[7rem]">
          Oops!
        </h1>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-slate-400 sm:mt-6 sm:text-sm">
          Error 404 - Page Not Found
        </p>

        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-500 sm:mt-5 sm:text-lg sm:leading-8">
          The station you&apos;re looking for could not be found. It seems
          you&apos;ve taken the wrong track!
        </p>

        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className={`group inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 text-sm font-semibold text-white shadow-sm shadow-brand/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md hover:shadow-brand/25 sm:w-auto ${FOCUS_RING}`}
          >
            <HomeIcon className="size-4" />
            Back to Home
          </Link>

          <GoBackButton
            className={`group inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 transition-colors duration-200 hover:border-brand/30 hover:bg-brand-soft/60 hover:text-brand-dark sm:w-auto ${FOCUS_RING}`}
          >
            <ArrowLeftIcon className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            Go Back
          </GoBackButton>
        </div>
      </section>

      <div className="relative mt-auto w-full overflow-hidden">
        <div className="h-[42vh] min-h-[300px] w-full sm:h-[44vh] lg:h-[46vh]">
          <RailwayIllustration />
        </div>
      </div>
    </main>
  );
}
