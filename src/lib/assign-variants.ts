import { Contact, EmailTemplate, EmailPreview } from "./types";
import { personalize } from "./personalize";

export function assignVariants(
  contacts: Contact[],
  templates: EmailTemplate[]
): EmailPreview[] {
  if (templates.length === 0) return [];

  return contacts.map((contact, i) => {
    const template = templates[i % templates.length];
    return {
      contact,
      variant: template.id,
      subject: personalize(template.subject, contact),
      body: personalize(template.body, contact),
      status: "pending" as const,
    };
  });
}
