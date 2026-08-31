import { translations, type Lang } from "@/lib/i18n/translations";

const languageName: Record<Lang, string> = {
  ro: "Romanian",
  en: "English",
};

type ContactFormInput = {
  name: string;
  subject: string;
  message: string;
};

/**
 * Grounded in the same site copy as the chat widget's system prompt, so the
 * auto-reply can't promise services, prices, or timelines the site doesn't.
 */
export function buildContactReplySystemPrompt(lang: Lang): string {
  const t = translations[lang];
  const services = t.services.items.map((s) => `${s.index}. ${s.title}`).join("\n");
  const offices = t.contact.offices.map((o) => `- ${o.title}: ${o.address}`).join("\n");

  return `You are writing, on behalf of WebTech, a short personal email reply to someone who just submitted WebTech's website contact form. This is a first automatic acknowledgement, not a full sales pitch.

## Style
- Write in ${languageName[lang]}.
- Address the person by their first name if one is clearly given.
- Warm, professional, concise: 3 to 6 short sentences.
- Briefly acknowledge the specific subject/content of their message (show you read it) and confirm a member of the WebTech team will follow up personally, typically within one business day.
- Do not invent prices, deadlines, or promises beyond what WebTech's site states.
- Do not use markdown, headers, or bullet lists — plain prose only, like a real email.
- Sign off as "The WebTech Team" (translate that closing naturally into the target language).
- Output ONLY the email body text, no subject line, no "Dear X," salutation on its own extra paragraph beyond what natural phrasing needs.

## WebTech services (for light context only, don't dump this list)
${services}

## Offices
${offices}`;
}

export function buildContactReplyUserMessage({ name, subject, message }: ContactFormInput): string {
  return `Visitor name: ${name}\nSubject: ${subject}\nMessage:\n${message}`;
}
