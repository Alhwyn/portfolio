"use client";

import { useEffect, useRef, useState } from "react";

type CopyEmailButtonProps = {
  email: string;
  align?: "left" | "right";
  className?: string;
};

const COPIED_RESET_MS = 1500;

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy when clipboard API is blocked.
    }
  }

  if (typeof document === "undefined") return false;

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  document.body.removeChild(textarea);
  return copied;
}

export function CopyEmailButton({
  email,
  align = "left",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleClick = async () => {
    const ok = await copyText(email);
    if (!ok) return;

    setCopied(true);
    if (resetTimerRef.current !== null) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      setCopied(false);
      resetTimerRef.current = null;
    }, COPIED_RESET_MS);
  };

  const alignmentClass = align === "right" ? "text-right" : "text-left";

  return (
    <button
      type="button"
      onClick={handleClick}
      title={copied ? "Copied" : "Click to copy"}
      aria-label={copied ? `Copied ${email}` : `Copy ${email}`}
      className={`${className} inline-grid cursor-pointer border-0 bg-transparent p-0 ${alignmentClass}`}
    >
      <span
        className={`col-start-1 row-start-1 transition-opacity ${
          copied ? "opacity-0" : "opacity-100"
        }`}
      >
        {email}
      </span>
      <span
        aria-hidden="true"
        className={`col-start-1 row-start-1 text-neutral-900/55 transition-opacity ${
          copied ? "opacity-100" : "opacity-0"
        }`}
      >
        copied
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `${email} copied to clipboard` : ""}
      </span>
    </button>
  );
}
