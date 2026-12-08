import React, { useState } from "react";
import { Modal } from "./Modal";
import { uploadFile } from "../api/endpoints";
import { formatBytes } from "../utils/format";
import { CheckIcon, FileIcon, SpinnerIcon, UploadIcon, WarningIcon } from "./icons";

interface FileProgress {
  file: File;
  progress: number;
  error?: string;
  done?: boolean;
}

export function UploadModal({
  bucket,
  prefix,
  onClose,
  onUploaded,
}: {
  bucket: string;
  prefix: string;
  onClose: () => void;
  onUploaded: () => void;
}) {
  const [items, setItems] = useState<FileProgress[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const startUploads = async (list: FileProgress[]) => {
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      try {
        await uploadFile(bucket, prefix, item.file, (pct) => {
          setItems((prev) =>
            prev.map((it) => (it.file === item.file ? { ...it, progress: pct } : it)),
          );
        });
        setItems((prev) =>
          prev.map((it) => (it.file === item.file ? { ...it, progress: 100, done: true } : it)),
        );
      } catch (err) {
        setItems((prev) =>
          prev.map((it) =>
            it.file === item.file
              ? { ...it, error: err instanceof Error ? err.message : "Upload failed" }
              : it,
          ),
        );
      }
    }
    onUploaded();
  };

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const newItems = Array.from(files).map((file) => ({ file, progress: 0 }));
    setItems((prev) => [...prev, ...newItems]);
    startUploads(newItems);
  };

  const uploading = items.some((it) => !it.done && !it.error);
  const doneCount = items.filter((it) => it.done).length;

  return (
    <Modal title="Upload files" onClose={onClose}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFilesSelected(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all ${
          dragOver
            ? "scale-[1.01] border-ember-400 bg-ember-50 dark:bg-ember-950/40"
            : "border-paper-200 bg-paper-50/60 dark:border-paper-700 dark:bg-paper-950/30"
        }`}
      >
        <span
          className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
            dragOver
              ? "bg-ember-500 text-white"
              : "bg-ember-50 text-ember-600 dark:bg-ember-950 dark:text-ember-400"
          }`}
        >
          <UploadIcon className="h-6 w-6" />
        </span>
        <p className="text-sm text-paper-600 dark:text-paper-300">
          Drag & drop files here, or{" "}
          <label className="cursor-pointer font-medium text-ember-600 hover:underline focus-within:underline dark:text-ember-400">
            browse
            <input
              type="file"
              multiple
              className="sr-only"
              onChange={(e) => {
                handleFilesSelected(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        </p>
        <p className="mt-1.5 rounded-full bg-paper-100 px-2.5 py-0.5 font-mono text-xs text-paper-500 dark:bg-paper-800 dark:text-paper-400">
          {bucket}/{prefix}
        </p>
      </div>

      {items.length > 0 && (
        <ul className="mt-4 max-h-52 space-y-2.5 overflow-auto pr-1">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm">
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${
                  item.error
                    ? "bg-red-50 text-red-500 dark:bg-red-950"
                    : item.done
                      ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400"
                      : "bg-paper-100 text-paper-500 dark:bg-paper-800"
                }`}
              >
                {item.error ? (
                  <WarningIcon className="h-4 w-4" />
                ) : item.done ? (
                  <CheckIcon className="h-4 w-4" />
                ) : (
                  <FileIcon className="h-4 w-4" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-paper-700 dark:text-paper-200">{item.file.name}</span>
                  <span className="shrink-0 font-mono text-xs text-paper-400 dark:text-paper-500">
                    {item.error ? "Failed" : item.done ? formatBytes(item.file.size) : `${item.progress}%`}
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={item.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Uploading ${item.file.name}`}
                  className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-paper-100 dark:bg-paper-800"
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      item.error ? "bg-red-500" : item.done ? "bg-emerald-500" : "bg-ember-500"
                    }`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                {item.error && <p className="mt-0.5 text-xs text-red-500">{item.error}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 text-xs text-paper-400 dark:text-paper-500" aria-live="polite">
          {uploading && <SpinnerIcon className="h-3.5 w-3.5" />}
          {items.length > 0 && `${doneCount} of ${items.length} uploaded`}
        </span>
        <button onClick={onClose} className="btn-secondary">
          {items.length > 0 && !uploading ? "Done" : "Close"}
        </button>
      </div>
    </Modal>
  );
}
