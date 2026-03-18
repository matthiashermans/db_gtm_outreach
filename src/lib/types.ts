export interface Contact {
  company: string;
  emailLogic: string;
  role: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface EmailTemplate {
  id: string;
  label: string;
  subject: string;
  body: string;
}

export interface EmailPreview {
  contact: Contact;
  variant: string;
  subject: string;
  body: string;
  status: "pending" | "sending" | "sent" | "error";
  error?: string;
}
