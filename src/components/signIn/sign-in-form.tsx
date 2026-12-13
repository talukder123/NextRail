"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import Logo, { BrandMark } from "@/components/shared/Logo";

const RAILWAY_IMAGE =
  "https://images.unsplash.com/photo-1685858874777-b87106319be7?auto=format&fit=crop&w=1400&h=1800&q=80";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50";

const FIELD_CLASS =
  "h-12 w-full rounded-sm border border-slate-300 bg-white text-[15px] text-slate-800 placeholder:text-slate-400 transition-colors duration-200 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

function MailIcon({ className }: { className?: string }) {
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
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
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
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function EyeIcon({ className }: { className?: string }) {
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
      <path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon({ className }: { className?: string }) {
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
      <path d="M10.73 5.08A10.74 10.74 0 0 1 21.94 11.65a1 1 0 0 1 0 .7 10.75 10.75 0 0 1-1.44 1.9" />
      <path d="M14.08 14.16a10.75 10.75 0 0 1-6.48-9.78" />
      <path d="M17.48 17.5a10.75 10.75 0 0 1-15.42-5.15 1 1 0 0 1 0-.7 10.75 10.75 0 0 1 4.45-5.14" />
      <path d="m2 2 20 20" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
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
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.99 5.99 0 0 1-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09a6.2 6.2 0 0 1-.35-2.09c0-.73.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
      />
    </svg>
  );
}

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className="flex w-full flex-1 justify-center bg-slate-50 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <div className="mx-auto grid w-full max-w-[1200px] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm lg:min-h-[calc(100dvh_-_10.75rem)] lg:grid-cols-2">
        <section
          aria-label="NextRail"
          className="relative flex min-h-[320px] min-w-0 flex-col justify-between overflow-hidden bg-brand-dark px-6 py-6 sm:px-10 sm:py-8 lg:px-12 lg:py-12"
        >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              `linear-gradient(180deg, rgba(3,41,31,0.92) 0%, rgba(4,54,40,0.55) 48%, rgba(3,41,31,0.95) 100%), url("${RAILWAY_IMAGE}")`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(110deg,rgba(3,41,31,0.72)_0%,rgba(3,41,31,0.18)_60%,transparent_100%)]"
        />

        <div className="relative flex items-center gap-2.5">
          <BrandMark id="nextrail-signin-hero" className="size-9 shadow-sm shadow-black/20 lg:size-10" />
          <span className="text-[22px] font-semibold leading-none tracking-[-0.03em] text-white">
            Next<span className="text-[#D1FAE5]">Rail</span>
          </span>
        </div>

        <div className="relative mt-14 max-w-md lg:mt-0">
          <span className="inline-flex items-center gap-2 border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
            <span aria-hidden="true" className="size-1.5 bg-[#D1FAE5]" />
            Bangladesh Railway Booking
          </span>

          <p className="mt-5 max-w-sm text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl">
            Your journey starts on the right track.
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
            Book trains across Bangladesh with confidence, from the first
            platform to the last stop.
          </p>

          <p className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
            <span aria-hidden="true" className="h-px w-6 bg-white/30" />
            Dhaka · Chattogram · Sylhet
          </p>
        </div>
      </section>

        <section className="flex min-w-0 items-center justify-center bg-slate-50 px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-16">
        <div className="w-full max-w-[420px]">
          <Logo markId="nextrail-signin-logo" />

          <div className="mt-8">
            <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] text-slate-800 sm:text-4xl">
              Welcome Back!
            </h1>
            <p className="mt-2 text-[15px] leading-6 text-slate-500">
              Sign in to continue your journey.
            </p>
          </div>

          <form onSubmit={handleSignIn} className="mt-8 space-y-5">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Email address
              </label>
              <div className="relative">
                <MailIcon className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  placeholder="you@example.com"
                  className={`${FIELD_CLASS} pl-11 pr-4`}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <LockIcon className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
                  className={`${FIELD_CLASS} pl-11 pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className={`absolute right-1 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-sm text-slate-400 transition-colors duration-200 hover:text-brand-dark ${FOCUS_RING}`}
                >
                  {showPassword ? (
                    <EyeOffIcon className="size-[18px]" />
                  ) : (
                    <EyeIcon className="size-[18px]" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className={`text-sm font-medium text-brand-dark transition-colors duration-200 hover:text-brand ${FOCUS_RING}`}
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className={`group inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-brand px-6 text-sm font-semibold text-white shadow-sm shadow-brand/25 transition-all duration-200 hover:bg-brand-dark hover:shadow-md hover:shadow-brand/20 ${FOCUS_RING}`}
            >
              Sign In
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <div className="flex items-center gap-4 py-1">
              <span aria-hidden="true" className="h-px flex-1 bg-slate-200" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                OR
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-slate-200" />
            </div>

            <button
              type="button"
              className={`inline-flex h-12 w-full items-center justify-center gap-3 rounded-sm border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors duration-200 hover:border-brand/40 hover:bg-brand-soft/40 hover:text-slate-900 ${FOCUS_RING}`}
            >
              <GoogleIcon className="size-5" />
              Continue with Google
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            New to NextRail?{" "}
            <Link
              href="/signup"
              className={`font-semibold text-brand-dark transition-colors duration-200 hover:text-brand ${FOCUS_RING}`}
            >
              Sign up
            </Link>
          </p>
        </div>
        </section>
      </div>
    </div>
  );
}
