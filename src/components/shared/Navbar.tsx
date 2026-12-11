"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Trains", href: "/trains" },
  { label: "Routes", href: "/routes" },
  { label: "My Bookings", href: "/bookings" },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

function isActiveLink(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="nextrail-mark"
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
      <rect width="40" height="40" rx="11" fill="url(#nextrail-mark)" />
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

function Logo() {
  return (
    <Link
      href="/"
      aria-label="NextRail home"
      className={`group flex shrink-0 items-center gap-2.5 rounded-xl transition-opacity duration-200 hover:opacity-90 ${FOCUS_RING}`}
    >
      <BrandMark className="size-9 shadow-sm shadow-brand-dark/20 transition-transform duration-300 group-hover:-translate-y-0.5 lg:size-10" />
      <span className="text-[22px] font-semibold leading-none tracking-[-0.03em] text-brand-dark">
        Next<span className="text-brand">Rail</span>
      </span>
    </Link>
  );
}

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="m6 3.5 4.5 4.5L6 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-brand-dark via-brand to-[#11a575]"
      />

      <div className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
            <Logo />

            <nav
              aria-label="Primary"
              className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 lg:flex"
            >
              {NAV_LINKS.map((link) => {
                const active = isActiveLink(pathname, link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${FOCUS_RING} ${
                      active
                        ? "bg-brand-soft text-brand-dark"
                        : "text-slate-600 hover:bg-slate-50 hover:text-brand-dark"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5">
              <div className="hidden items-center gap-1.5 lg:flex">
                <Link
                  href="/signin"
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-slate-100 hover:text-brand-dark ${FOCUS_RING}`}
                >
                  Sign In
                </Link>

                <Link
                  href="/signup"
                  className={`group inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-md hover:shadow-brand/25 ${FOCUS_RING}`}
                >
                  Get Started
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className={`-mr-2 inline-flex size-11 items-center justify-center rounded-xl text-slate-700 transition-colors duration-200 hover:bg-slate-100 hover:text-brand-dark lg:hidden ${FOCUS_RING}`}
              >
                <span aria-hidden="true" className="relative block size-5">
                  <span
                    className={`absolute left-0 top-1 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                      menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 rounded-full bg-current transition-all duration-200 motion-reduce:transition-none ${
                      menuOpen ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  <span
                    className={`absolute bottom-1 left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                      menuOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          <div
            id="mobile-nav"
            aria-hidden={!menuOpen}
            inert={!menuOpen}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none lg:hidden ${
              menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain pb-5">
                <nav
                  aria-label="Mobile primary"
                  className="flex flex-col gap-1 border-t border-slate-100 pt-3"
                >
                  {NAV_LINKS.map((link) => {
                    const active = isActiveLink(pathname, link.href);

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-medium transition-colors duration-200 ${FOCUS_RING} ${
                          active
                            ? "bg-brand-soft text-brand-dark"
                            : "text-slate-700 hover:bg-slate-50 hover:text-brand-dark"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`size-1.5 rounded-full transition-colors duration-200 ${
                              active
                                ? "bg-brand"
                                : "bg-slate-300 group-hover:bg-brand"
                            }`}
                          />
                          {link.label}
                        </span>
                        <ChevronRight
                          className={`size-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
                            active ? "text-brand" : "text-slate-300"
                          }`}
                        />
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                  <Link
                    href="/signin"
                    onClick={() => setMenuOpen(false)}
                    className={`flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition-colors duration-200 hover:border-brand/30 hover:bg-brand-soft/60 hover:text-brand-dark ${FOCUS_RING}`}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMenuOpen(false)}
                    className={`flex h-11 items-center justify-center gap-1.5 rounded-lg bg-brand text-sm font-semibold text-white shadow-sm shadow-brand/25 transition-colors duration-200 hover:bg-brand-dark ${FOCUS_RING}`}
                  >
                    Get Started
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>

                <p className="mt-5 flex items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                  <span aria-hidden="true" className="h-px w-6 bg-slate-200" />
                  NextRail · Bangladesh
                  <span aria-hidden="true" className="h-px w-6 bg-slate-200" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
