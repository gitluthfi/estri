import React from "react";

// Label + control. The control sits inside the <label>, so it is associated
// for screen readers and clicking the label focuses it, without needing ids.
export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-paper-700 dark:text-paper-300">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-paper-400 dark:text-paper-500">{hint}</span>}
    </label>
  );
}
