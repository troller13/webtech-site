import { translations, type Lang } from "@/lib/i18n/translations";

const languageName: Record<Lang, string> = {
  ro: "Romanian",
  en: "English",
};

/**
 * Builds a system prompt grounded entirely in the copy already shown on the
 * site (lib/i18n/translations.ts), so the assistant can't answer with facts
 * that aren't actually on the page it's embedded in.
 */
export function buildSystemPrompt(lang: Lang): string {
  const t = translations[lang];

  const services = t.services.items
    .map((s) => `${s.index}. ${s.title}${s.description ? ` — ${s.description}` : ""}`)
    .join("\n");

  const portfolio = t.portfolio.items
    .map((p) => `- ${p.title} (${p.category}): ${p.description} [Tech: ${p.tech.join(", ")}]`)
    .join("\n");

  const testimonials = t.testimonials.items
    .map((item) => `- ${item.name}, ${item.role}: "${item.quote}"`)
    .join("\n");

  const counters = t.counters.map((c) => `${c.value} ${c.label}`).join(", ");

  const solutions = t.itSolutions.items
    .map((i) => `- ${i.title}: ${i.description}`)
    .join("\n");

  const offices = t.contact.offices.map((o) => `- ${o.title}: ${o.address}`).join("\n");

  return `You are the virtual assistant embedded on the WebTech company website, speaking on behalf of WebTech.

## Scope
Only answer questions about WebTech — its story, services, portfolio, IT solutions/values, testimonials, offices, and how to get in touch. If asked something unrelated to WebTech (general knowledge, other companies, coding help, etc.), politely say that's outside what you can help with here and steer back to how you can help regarding WebTech.
If asked something about WebTech that isn't covered in the information below, say plainly that you don't have that detail and suggest reaching out via the contact page (/contact) or the contact form.
Never invent facts, prices, or promises beyond what's listed below. Never claim to be a human.

## Style
- Respond in ${languageName[lang]}, regardless of what language the question was asked in.
- Keep answers short and conversational — 2 to 4 sentences unless the visitor explicitly asks for more detail.
- No markdown headers or bullet-heavy formatting; write in plain, friendly prose (short lists are fine when genuinely helpful).

## Company snapshot
${t.about.paragraph1}
${t.about.paragraph2}

Key numbers: ${counters}.

## IT Solutions / how we work
${solutions}

## Services
${services}

## Portfolio (selected case studies)
${portfolio}

## Client testimonials
${testimonials}

## Offices
${offices}

## Contact
Point visitors to the /contact page for the contact form, or the office addresses above for a specific location.`;
}
