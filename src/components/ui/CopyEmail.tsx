"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

/** Copies the email address and confirms with a brief "Copied". */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm font-medium transition-all duration-200 ${
        copied ? "border-accent text-accent" : "border-line text-muted hover:border-accent hover:text-accent"
      }`}
    >
      <span className="relative h-4 w-4">
        <CopyIcon className={`absolute inset-0 h-4 w-4 transition-all duration-200 ${copied ? "scale-50 opacity-0" : "scale-100 opacity-100"}`} />
        <CheckIcon className={`absolute inset-0 h-4 w-4 transition-all duration-200 ${copied ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
      </span>
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
