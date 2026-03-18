"use client";

import { useState } from "react";
import { useOutreachStore } from "@/hooks/use-outreach-store";

const VARIANT_COLORS: Record<string, string> = {
  A: "bg-blue-600",
  B: "bg-green-600",
  C: "bg-orange-600",
};

export function PreviewSendStep() {
  const { previews, updatePreviewStatus, setStep } = useOutreachStore();
  const [sending, setSending] = useState(false);
  const [filter, setFilter] = useState<string | null>(null);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const filtered = filter
    ? previews.filter((p) => p.variant === filter)
    : previews;

  const sentCount = previews.filter((p) => p.status === "sent").length;
  const errorCount = previews.filter((p) => p.status === "error").length;
  const variants = [...new Set(previews.map((p) => p.variant))];

  const handleSendAll = async () => {
    if (
      !confirm(
        `Send ${previews.length} emails? This will use your Gmail account.`
      )
    )
      return;

    setSending(true);

    for (let i = 0; i < previews.length; i++) {
      if (previews[i].status === "sent") continue;

      updatePreviewStatus(i, "sending");

      try {
        const res = await fetch("/api/send-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: previews[i].contact.email,
            subject: previews[i].subject,
            body: previews[i].body,
          }),
        });

        const data = await res.json();

        if (res.ok) {
          updatePreviewStatus(i, "sent");
        } else {
          updatePreviewStatus(i, "error", data.error);
        }
      } catch (err) {
        updatePreviewStatus(
          i,
          "error",
          err instanceof Error ? err.message : "Network error"
        );
      }

      // 500ms delay between emails
      if (i < previews.length - 1) {
        await new Promise((r) => setTimeout(r, 500));
      }
    }

    setSending(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setStep(1)}
            className="rounded bg-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-600 transition"
          >
            ← Back
          </button>
          <div className="text-sm text-gray-300">
            <span className="font-medium">{previews.length}</span> emails
            {sentCount > 0 && (
              <span className="ml-2 text-green-400">{sentCount} sent</span>
            )}
            {errorCount > 0 && (
              <span className="ml-2 text-red-400">{errorCount} failed</span>
            )}
          </div>
        </div>
        <button
          onClick={handleSendAll}
          disabled={sending || sentCount === previews.length}
          className="rounded bg-red-600 px-6 py-2 text-sm font-medium text-white hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          {sending
            ? `Sending... (${sentCount}/${previews.length})`
            : sentCount === previews.length
            ? "All sent!"
            : `Send ${previews.length - sentCount} emails`}
        </button>
      </div>

      {/* Variant filters */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter(null)}
          className={`rounded px-3 py-1.5 text-xs font-medium transition ${
            filter === null
              ? "bg-gray-600 text-white"
              : "bg-gray-800 text-gray-400 hover:text-gray-200"
          }`}
        >
          All ({previews.length})
        </button>
        {variants.map((v) => {
          const count = previews.filter((p) => p.variant === v).length;
          return (
            <button
              key={v}
              onClick={() => setFilter(filter === v ? null : v)}
              className={`rounded px-3 py-1.5 text-xs font-medium transition ${
                filter === v
                  ? `${VARIANT_COLORS[v]} text-white`
                  : "bg-gray-800 text-gray-400 hover:text-gray-200"
              }`}
            >
              Variant {v} ({count})
            </button>
          );
        })}
      </div>

      {/* Email cards */}
      <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
        {filtered.map((preview, displayIdx) => {
          const realIdx = previews.indexOf(preview);
          const isExpanded = expandedIdx === realIdx;

          return (
            <div
              key={realIdx}
              className="rounded-lg border border-gray-700 bg-gray-900 p-4 cursor-pointer hover:border-gray-600 transition"
              onClick={() => setExpandedIdx(isExpanded ? null : realIdx)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded px-2 py-0.5 text-xs font-medium text-white ${VARIANT_COLORS[preview.variant]}`}
                  >
                    {preview.variant}
                  </span>
                  <span className="text-sm text-gray-300">
                    To: <span className="font-mono">{preview.contact.email}</span>
                  </span>
                  <span className="text-xs text-gray-500">
                    {preview.contact.company} / {preview.contact.role}
                  </span>
                </div>
                <span
                  className={`text-xs font-medium ${
                    preview.status === "sent"
                      ? "text-green-400"
                      : preview.status === "error"
                      ? "text-red-400"
                      : preview.status === "sending"
                      ? "text-yellow-400"
                      : "text-gray-500"
                  }`}
                >
                  {preview.status}
                </span>
              </div>

              <p className="text-sm text-gray-400 truncate">
                <span className="text-gray-500">Subject:</span>{" "}
                {preview.subject}
              </p>

              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <p className="text-xs text-gray-500 mb-1">CC: rashiq.z@gmail.com</p>
                  <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                    {preview.body}
                  </pre>
                  {preview.error && (
                    <p className="mt-2 text-sm text-red-400">
                      Error: {preview.error}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
