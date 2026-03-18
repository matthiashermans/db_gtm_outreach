"use client";

import { useState } from "react";
import { useOutreachStore } from "@/hooks/use-outreach-store";
import { parseTSV } from "@/lib/parse-tsv";

export function PasteStep() {
  const [rawText, setRawText] = useState("");
  const [warnings, setWarnings] = useState<string[]>([]);
  const { contacts, setContacts, setStep } = useOutreachStore();

  const handleParse = () => {
    const { contacts: parsed, warnings: w } = parseTSV(rawText);
    setContacts(parsed);
    setWarnings(w);
  };

  const handleClear = () => {
    setRawText("");
    setContacts([]);
    setWarnings([]);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Paste your spreadsheet data (tab or comma separated)
        </label>
        <p className="text-xs text-gray-500 mb-3">
          Columns: Company, Email Logic, Role, First Name, Last Name, Email
        </p>
        <textarea
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder={`Stripe\tfirst.last@stripe.com\tCTO\tDavid\tSingleton\tdavid.singleton@stripe.com\nDatadog\tfirst.last@datadoghq.com\tVP Eng\tAlexis\tLê-Quôc\talexis@datadoghq.com`}
          className="w-full h-48 rounded-lg border border-gray-700 bg-gray-900 p-4 text-sm text-gray-200 font-mono placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
        />
        <div className="flex gap-3 mt-3">
          <button
            onClick={handleParse}
            disabled={!rawText.trim()}
            className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            Parse
          </button>
          <button
            onClick={handleClear}
            className="rounded bg-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-600 transition"
          >
            Clear
          </button>
        </div>
      </div>

      {warnings.length > 0 && (
        <div className="rounded-lg border border-yellow-700 bg-yellow-950 p-3">
          {warnings.map((w, i) => (
            <p key={i} className="text-sm text-yellow-300">
              {w}
            </p>
          ))}
        </div>
      )}

      {contacts.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-300">
              {contacts.length} contact{contacts.length !== 1 ? "s" : ""} parsed
            </h3>
            <button
              onClick={() => setStep(1)}
              className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-500 transition"
            >
              Next: Edit Templates →
            </button>
          </div>
          <div className="overflow-x-auto rounded-lg border border-gray-700">
            <table className="w-full text-sm text-left text-gray-300">
              <thead className="text-xs uppercase bg-gray-800 text-gray-400">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">First</th>
                  <th className="px-4 py-3">Last</th>
                  <th className="px-4 py-3">Email</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((c, i) => (
                  <tr key={i} className="border-t border-gray-700 hover:bg-gray-800/50">
                    <td className="px-4 py-2 text-gray-500">{i + 1}</td>
                    <td className="px-4 py-2">{c.company}</td>
                    <td className="px-4 py-2">{c.role}</td>
                    <td className="px-4 py-2">{c.firstName}</td>
                    <td className="px-4 py-2">{c.lastName}</td>
                    <td className="px-4 py-2 font-mono text-xs">{c.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
