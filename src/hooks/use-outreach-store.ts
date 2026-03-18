import { create } from "zustand";
import { Contact, EmailTemplate, EmailPreview } from "@/lib/types";
import { DEFAULT_TEMPLATES } from "@/lib/default-templates";
import { assignVariants } from "@/lib/assign-variants";

interface OutreachStore {
  contacts: Contact[];
  templates: EmailTemplate[];
  previews: EmailPreview[];
  step: number;
  setContacts: (contacts: Contact[]) => void;
  updateTemplate: (id: string, partial: Partial<EmailTemplate>) => void;
  generatePreviews: () => void;
  updatePreviewStatus: (
    index: number,
    status: EmailPreview["status"],
    error?: string
  ) => void;
  setStep: (step: number) => void;
  reset: () => void;
}

export const useOutreachStore = create<OutreachStore>((set, get) => ({
  contacts: [],
  templates: DEFAULT_TEMPLATES,
  previews: [],
  step: 0,

  setContacts: (contacts) => set({ contacts }),

  updateTemplate: (id, partial) =>
    set((state) => ({
      templates: state.templates.map((t) =>
        t.id === id ? { ...t, ...partial } : t
      ),
    })),

  generatePreviews: () => {
    const { contacts, templates } = get();
    const activeTemplates = templates.filter(
      (t) => t.subject.trim() || t.body.trim()
    );
    set({ previews: assignVariants(contacts, activeTemplates) });
  },

  updatePreviewStatus: (index, status, error) =>
    set((state) => ({
      previews: state.previews.map((p, i) =>
        i === index ? { ...p, status, error } : p
      ),
    })),

  setStep: (step) => set({ step }),

  reset: () =>
    set({
      contacts: [],
      templates: DEFAULT_TEMPLATES,
      previews: [],
      step: 0,
    }),
}));
