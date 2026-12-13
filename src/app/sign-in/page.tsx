import type { Metadata } from "next";
import SignInForm from "@/components/signIn/sign-in-form";

export const metadata: Metadata = {
  title: "Sign In | NextRail",
  description:
    "Sign in to your NextRail account to continue your railway journey across Bangladesh.",
};

export default function SignInPage() {
  return (
    <main className="flex flex-1 bg-slate-50">
      <SignInForm />
    </main>
  );
}
