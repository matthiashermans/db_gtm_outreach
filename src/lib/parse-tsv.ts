import { Contact } from "./types";

export function parseTSV(text: string): { contacts: Contact[]; warnings: string[] } {
  const lines = text.trim().split(/\r?\n/);
  const contacts: Contact[] = [];
  const warnings: string[] = [];

  if (lines.length === 0) {
    return { contacts, warnings: ["No data found"] };
  }

  let startIdx = 0;
  const firstLine = lines[0].toLowerCase();
  if (firstLine.includes("company") || firstLine.includes("first name") || firstLine.includes("email")) {
    startIdx = 1;
  }

  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Support both tab and comma separated
    let cols: string[];
    if (line.includes("\t")) {
      cols = line.split("\t").map((c) => c.trim());
    } else {
      cols = line.split(",").map((c) => c.trim());
    }

    if (cols.length < 5) {
      warnings.push(`Row ${i + 1}: Expected at least 5 columns, got ${cols.length}. Skipped.`);
      continue;
    }

    contacts.push({
      company: cols[0],
      emailLogic: cols[1] || "",
      role: cols[2] || "",
      firstName: cols[3],
      lastName: cols[4],
      email: cols[5] || "",
    });
  }

  return { contacts, warnings };
}
