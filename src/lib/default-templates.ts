import { EmailTemplate } from "./types";

export const DEFAULT_TEMPLATES: EmailTemplate[] = [
  {
    id: "A",
    label: "Variant A",
    subject:
      "Piloting LLM reasoning over datadog / grafana on query level - 5 beta spots left",
    body: `Hey {{FIRST_NAME}},

Reaching out because you seem close to platform / DB reliability at {{COMPANY}}. We're piloting a lightweight layer for teams using Datadog / Grafana / ... that flags latency creep and outage risk before it becomes an incident, plus suggests what to fix. Just wondering, how are you currently managing those issues?

We're onboarding 5 beta teams at €1k/month. Relevant to you, or someone else on your team?

https://calendly.com/hermans-matthias/30-minute-session

All the best,
Matthias & Rashiq`,
  },
  {
    id: "B",
    label: "Variant B",
    subject:
      "Piloting LLM reasoning over datadog / grafana on query level - 5 beta spots left",
    body: `Hey {{FIRST_NAME}},

Reaching out because you seem close to platform / DB reliability at {{COMPANY}}. We're piloting a lightweight layer for teams using Datadog / Grafana / ... that flags latency creep and outage risk before it becomes an incident, plus suggests what to fix. Just wondering, how are you currently managing those issues?

We're onboarding 5 beta teams at €1k/month. Relevant to you, or someone else on your team?

https://calendly.com/hermans-matthias/30-minute-session

All the best,
Matthias & Rashiq`,
  },
  {
    id: "C",
    label: "Variant C",
    subject:
      "Piloting LLM reasoning over datadog / grafana on query level - 5 beta spots left",
    body: `Hey {{FIRST_NAME}},

Reaching out because you seem close to platform / DB reliability at {{COMPANY}}. We're piloting a lightweight layer for teams using Datadog / Grafana / ... that flags latency creep and outage risk before it becomes an incident, plus suggests what to fix. Just wondering, how are you currently managing those issues?

We're onboarding 5 beta teams at €1k/month. Relevant to you, or someone else on your team?

https://calendly.com/hermans-matthias/30-minute-session

All the best,
Matthias & Rashiq`,
  },
];
