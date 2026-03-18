"use client";

import { useState } from "react";
import { useOutreachStore } from "@/hooks/use-outreach-store";

const PLACEHOLDERS = [
  "{{FIRST_NAME}}",
  "{{LAST_NAME}}",
  "{{COMPANY}}",
  "{{ROLE}}",
  "{{EMAIL}}",
];

const VARIANT_COLORS: Record<string, string> = {
  A: "bg-blue-600",
  B: "bg-green-600",
  C: "bg-orange-600",
};

export function TemplatesStep() {
  const { templates, updateTemplate, setStep, generatePreviews, contacts } =
    useOutreachStore();
  const [activeTab, setActiveTab] = useState("A");

  const activeTemplate = templates.find((t) => t.id === activeTab)!;

  const handleNext = () => {
    generatePreviews();
    setStep(2);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`rounded-t px-4 py-2 text-sm font-medium transition ${
                activeTab === t.id
                  ? `${VARIANT_COLORS[t.id]} text-white`
                  : "bg-gray-800 text-gray-400 hover:text-gray-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setStep(0)}
            className="rounded bg-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-600 transition"
          >
            ← Back
          </button>
          <button
            onClick={handleNext}
            disabled={contacts.length === 0}
            className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-500 disabled:opacity-40 transition"
          >
            Preview & Send →
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-gray-700 bg-gray-900 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Subject
          </label>
          <input
            type="text"
            value={activeTemplate.subject}
            onChange={(e) =>
              updateTemplate(activeTab, { subject: e.target.value })
            }
            className="w-full rounded border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Body
          </label>
          <textarea
            value={activeTemplate.body}
            onChange={(e) =>
              updateTemplate(activeTab, { body: e.target.value })
            }
            className="w-full h-72 rounded border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 font-mono leading-relaxed focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-2">
            Click to copy a placeholder:
          </p>
          <div className="flex flex-wrap gap-2">
            {PLACEHOLDERS.map((p) => (
              <button
                key={p}
                onClick={() => navigator.clipboard.writeText(p)}
                className="rounded bg-gray-700 px-2.5 py-1 text-xs font-mono text-gray-300 hover:bg-gray-600 transition"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
