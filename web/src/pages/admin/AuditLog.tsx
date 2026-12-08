import React, { useEffect, useState } from "react";
import * as api from "../../api/endpoints";
import { ErrorBanner } from "../../components/ErrorBanner";
import { EmptyState } from "../../components/EmptyState";
import { Field } from "../../components/Field";
import { PageHeader } from "../../components/PageHeader";
import { Avatar } from "../../components/Avatar";
import { Skeleton } from "../../components/Skeleton";
import { useToast } from "../../context/ToastContext";
import { LogArt, SearchArt } from "../../components/Art";
import { ActivityIcon } from "../../components/icons";
import { actionBadgeColor, formatDate } from "../../utils/format";
import type { AuditLogEntry } from "../../types";

const PAGE_SIZE = 50;

export default function AdminAuditLog() {
  const [entries, setEntries] = useState<AuditLogEntry[]>([]);
  const [actions, setActions] = useState<string[]>([]);
  const [actionFilter, setActionFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState("");
  const toast = useToast();

  useEffect(() => {
    api.adminListAuditActions().then(setActions).catch(() => {});
  }, []);

  const load = (filter: string) => {
    setLoading(true);
    setError("");
    api
      .adminListAuditLogs({ limit: PAGE_SIZE, offset: 0, action: filter || undefined })
      .then((res) => {
        setEntries(res.entries);
        setHasMore(res.hasMore);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load"))
      .finally(() => setLoading(false));
  };

  useEffect(() => load(actionFilter), [actionFilter]);

  const loadMore = async () => {
    setLoadingMore(true);
    try {
      const res = await api.adminListAuditLogs({
        limit: PAGE_SIZE,
        offset: entries.length,
        action: actionFilter || undefined,
      });
      setEntries((prev) => [...prev, ...res.entries]);
      setHasMore(res.hasMore);
    } catch (err) {
      toast.error("Failed to load more", err instanceof Error ? err.message : undefined);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="p-4 sm:p-6">
      <PageHeader
        icon={<ActivityIcon className="h-5 w-5" />}
        title="Audit Log"
        description="Every login and mutating action across estri — who did what, from where, and when."
        action={
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className="input w-full sm:w-auto"
          aria-label="Filter by action"
          >
            <option value="">All actions</option>
            {actions.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        }
      />

      <ErrorBanner message={error} />

      {loading ? (
        <div className="card space-y-3 p-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="h-7 w-7 rounded-full" />
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 flex-1 max-w-md" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="card overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-paper-200 text-xs uppercase tracking-wide text-paper-400 dark:border-paper-800 dark:text-paper-500">
                  <th className="px-4 py-2.5 font-medium">User</th>
                  <th className="px-4 py-2.5 font-medium">Action</th>
                  <th className="px-4 py-2.5 font-medium">Detail</th>
                  <th className="px-4 py-2.5 font-medium">IP</th>
                  <th className="px-4 py-2.5 font-medium text-right">When</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr
                    key={entry.id}
                    className="border-b border-paper-100 transition-colors last:border-0 hover:bg-paper-50/80 dark:border-paper-800 dark:hover:bg-paper-800/40"
                  >
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <Avatar name={entry.username || "system"} size="sm" />
                        <span className="font-medium text-paper-800 dark:text-paper-100">
                          {entry.username || "—"}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 font-mono text-xs font-medium ${actionBadgeColor(entry.action)}`}
                      >
                        {entry.action}
                      </span>
                    </td>
                    <td className="max-w-xs truncate px-4 py-2.5 font-mono text-xs text-paper-500 dark:text-paper-400">
                      {entry.detail || "—"}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs text-paper-400 dark:text-paper-500">
                      {entry.ipAddress || "—"}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-xs text-paper-400 dark:text-paper-500">
                      {formatDate(entry.createdAt)}
                    </td>
                  </tr>
                ))}
                {entries.length === 0 && (
                  <tr>
                    <td colSpan={5}>
                      {actionFilter ? (
                        <EmptyState
                          art={<SearchArt className="h-28 w-auto" />}
                          title="No matching activity"
                          description={`Nothing recorded for “${actionFilter}” yet.`}
                          action={
                            <button onClick={() => setActionFilter("")} className="btn-secondary">
                              Show all actions
                            </button>
                          }
                        />
                      ) : (
                        <EmptyState
                          art={<LogArt className="h-28 w-auto" />}
                          title="No activity recorded yet"
                          description="Logins and changes will show up here as they happen."
                        />
                      )}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {hasMore && (
            <div className="mt-4 flex justify-center">
              <button onClick={loadMore} disabled={loadingMore} className="btn-secondary">
                {loadingMore ? "Loading…" : "Load more"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
