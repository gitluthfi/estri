import React, { useEffect, useId } from "react";
import { CloseIcon } from "./icons";

export function Modal({
  title,
  onClose,
  children,
  wide,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}) {
  const titleId = useId();

  // Close on Escape, and stop the page behind the dialog from scrolling.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-paper-950/50 px-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`max-h-[90vh] w-full overflow-y-auto ${wide ? "max-w-2xl" : "max-w-md"} animate-pop-in rounded-2xl border border-paper-200 bg-white p-6 shadow-2xl shadow-paper-950/20 dark:border-paper-800 dark:bg-paper-900`}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id={titleId} className="truncate font-display text-base font-semibold text-paper-900 dark:text-paper-50">
            {title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="shrink-0 rounded-md p-1.5 text-paper-400 transition-colors hover:bg-paper-100 hover:text-paper-700 dark:hover:bg-paper-800 dark:hover:text-paper-200"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
