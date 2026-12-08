import { useId } from "react";

// estri's brand mark: an S3 bucket (stacked cylinder) on an ember gradient
// tile. Mirrors public/favicon.svg so the app and the browser tab match.
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="estri">
      <defs>
        <linearGradient id={id} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#eab164" />
          <stop offset=".55" stopColor="#cc7521" />
          <stop offset="1" stopColor="#8a4517" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${id})`} />
      <path d="M16 22v22c0 4.4 7.2 8 16 8s16-3.6 16-8V22z" fill="#fff" />
      <ellipse cx="32" cy="22" rx="16" ry="7" fill="#fff" />
      <ellipse cx="32" cy="22" rx="11" ry="4" fill="#8a4517" opacity=".85" />
      <path
        d="M16 33c0 4.4 7.2 8 16 8s16-3.6 16-8"
        stroke={`url(#${id})`}
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const mark = { sm: "h-7 w-7", md: "h-8 w-8", lg: "h-11 w-11" }[size];
  const text = { sm: "text-base", md: "text-lg", lg: "text-3xl" }[size];
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className={`${mark} drop-shadow-sm`} />
      <span className={`font-display ${text} font-semibold tracking-tight text-paper-900 dark:text-paper-50`}>
        estri
      </span>
    </span>
  );
}
