import { Contact } from "./types";

export function personalize(template: string, contact: Contact): string {
  return template
    .replace(/\{\{FIRST_NAME\}\}/gi, contact.firstName)
    .replace(/\{\{LAST_NAME\}\}/gi, contact.lastName)
    .replace(/\{\{COMPANY\}\}/gi, contact.company)
    .replace(/\{\{ROLE\}\}/gi, contact.role)
    .replace(/\{\{EMAIL\}\}/gi, contact.email);
}
