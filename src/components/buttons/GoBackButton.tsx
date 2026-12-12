"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

export default function GoBackButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();

  return (
    <button type="button" className={className} onClick={() => router.back()}>
      {children}
    </button>
  );
}
