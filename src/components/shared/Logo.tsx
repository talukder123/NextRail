import Link from "next/link";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export function BrandMark({
  className,
  id = "nextrail-mark",
}: {
  className?: string;
  id?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={id}
          x1="4"
          y1="2"
          x2="36"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0a9169" />
          <stop offset="1" stopColor="#065f46" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${id})`} />
      <path
        d="M14.5 9.5v21M25.5 9.5v21"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M11 15h18M11 20h18M11 25h18"
        stroke="#ffffff"
        strokeOpacity="0.5"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({ markId }: { markId?: string }) {
  return (
    <Link
      href="/"
      aria-label="NextRail home"
      className={`group flex shrink-0 items-center gap-2.5 rounded-xl transition-opacity duration-200 hover:opacity-90 ${FOCUS_RING}`}
    >
      <BrandMark
        id={markId}
        className="size-9 shadow-sm shadow-brand-dark/20 transition-transform duration-300 group-hover:-translate-y-0.5 lg:size-10"
      />
      <span className="text-[22px] font-semibold leading-none tracking-[-0.03em] text-brand-dark">
        Next<span className="text-brand">Rail</span>
      </span>
    </Link>
  );
}
