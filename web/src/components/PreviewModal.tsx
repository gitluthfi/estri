import React, { useEffect, useState } from "react";
import { Modal } from "./Modal";
import { previewUrl } from "../api/endpoints";
import { previewKind } from "../utils/format";
import type { ObjectEntry } from "../types";
import { api } from "../api/client";
import { ErrorBanner } from "./ErrorBanner";
import { SpinnerIcon } from "./icons";

export function PreviewModal({
  bucket,
  entry,
  onClose,
}: {
  bucket: string;
  entry: ObjectEntry;
  onClose: () => void;
}) {
  const kind = previewKind(entry.name);
  const url = previewUrl(bucket, entry.key);
  const [text, setText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mediaLoaded, setMediaLoaded] = useState(false);

  useEffect(() => {
    if (kind !== "text") return;
    api
      .get(url, { responseType: "text" })
      .then((res) => setText(res.data))
      .catch(() => setError("Failed to load preview"));
  }, [kind, url]);

  return (
    <Modal title={entry.name} onClose={onClose} wide>
      {kind === "image" && (
        <div className="relative flex min-h-40 items-center justify-center rounded-lg bg-paper-50 dark:bg-paper-950">
          {!mediaLoaded && <SpinnerIcon className="absolute h-5 w-5 text-paper-400" />}
          <img
            src={url}
            alt={entry.name}
            onLoad={() => setMediaLoaded(true)}
            onError={() => setMediaLoaded(true)}
            className="max-h-[70vh] w-full rounded-lg border border-paper-100 object-contain dark:border-paper-800"
          />
        </div>
      )}
      {kind === "pdf" && (
        <iframe
          title={entry.name}
          src={url}
          className="h-[70vh] w-full rounded-lg border border-paper-200 dark:border-paper-800"
        />
      )}
      {kind === "text" &&
        (error ? (
          <ErrorBanner message={error} className="" />
        ) : text === null ? (
          <div className="flex items-center justify-center gap-2 py-10 text-sm text-paper-400">
            <SpinnerIcon className="h-4 w-4" /> Loading…
          </div>
        ) : (
          <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap break-words rounded-lg bg-paper-950 p-4 font-mono text-xs leading-relaxed text-paper-100">
            {text}
          </pre>
        ))}
      {kind === null && (
        <p className="py-8 text-center text-sm text-paper-500 dark:text-paper-400">
          No inline preview available for this file type. Use Download instead.
        </p>
      )}
    </Modal>
  );
}
