import React from "react";

export function EmptyState({
  art,
  title,
  description,
  action,
  className = "py-16",
}: {
  art: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center justify-center px-6 text-center animate-fade-in ${className}`}>
      {art}
      <p className="mt-4 font-display text-base font-semibold text-paper-800 dark:text-paper-100">{title}</p>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-paper-500 dark:text-paper-400">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
