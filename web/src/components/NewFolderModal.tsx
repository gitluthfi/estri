import React, { useState } from "react";
import { Modal } from "./Modal";
import { createFolder } from "../api/endpoints";
import { ErrorBanner } from "./ErrorBanner";
import { Field } from "./Field";
import { SpinnerIcon } from "./icons";

export function NewFolderModal({
  bucket,
  prefix,
  onClose,
  onCreated,
}: {
  bucket: string;
  prefix: string;
  onClose: () => void;
  onCreated: () => void;
}) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      await createFolder(bucket, `${prefix}${name.trim()}`);
      onCreated();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create folder");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal title="New folder" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Folder name" hint={`Will be created in /${prefix}`}>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. reports-2026"
            className="input"
          />
        </Field>
        <ErrorBanner message={error} className="" />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={submitting || !name.trim()} className="btn-primary">
            {submitting && <SpinnerIcon className="h-4 w-4" />}
            Create folder
          </button>
        </div>
      </form>
    </Modal>
  );
}
