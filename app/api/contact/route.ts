import Anthropic from "@anthropic-ai/sdk";
import { getContactRecipient, getMailFrom, getMailTransporter } from "@/lib/email/transport";
import {
  buildContactReplySystemPrompt,
  buildContactReplyUserMessage,
} from "@/lib/chat/contactReplyPrompt";
import type { Lang } from "@/lib/i18n/translations";

export const runtime = "nodejs";

const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5";
const MAX_FIELD_CHARS = 200;
const MAX_MESSAGE_CHARS = 4000;

type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  lang: Lang;
};

function readField(value: unknown, maxChars: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > maxChars) return null;
  return trimmed;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parsePayload(body: unknown): ContactPayload | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;

  const name = readField(b.name, MAX_FIELD_CHARS);
  const email = readField(b.email, MAX_FIELD_CHARS);
  const subject = readField(b.subject, MAX_FIELD_CHARS);
  const message = readField(b.message, MAX_MESSAGE_CHARS);
  const lang: Lang = b.lang === "en" ? "en" : "ro";

  if (!name || !email || !subject || !message || !EMAIL_RE.test(email)) return null;

  return { name, email, subject, message, lang };
}

async function generateReply(payload: ContactPayload): Promise<string> {
  const anthropic = new Anthropic();
  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 500,
    output_config: { effort: "medium" },
    system: buildContactReplySystemPrompt(payload.lang),
    messages: [
      {
        role: "user",
        content: buildContactReplyUserMessage(payload),
      },
    ],
  });

  const text = response.content
    .filter((block): block is Anthropic.TextBlock => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();

  if (!text) throw new Error("empty_ai_reply");
  return text;
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response("missing_api_key", { status: 503 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response("invalid_json", { status: 400 });
  }

  const payload = parsePayload(body);
  if (!payload) {
    return new Response("invalid_payload", { status: 400 });
  }

  let transporter;
  try {
    transporter = getMailTransporter();
  } catch {
    return new Response("missing_smtp_config", { status: 503 });
  }

  let replyText: string;
  try {
    replyText = await generateReply(payload);
  } catch (err) {
    console.error("[contact] ai reply failed", err);
    return new Response("ai_reply_failed", { status: 502 });
  }

  const from = getMailFrom();
  const owner = getContactRecipient();

  try {
    await transporter.sendMail({
      from,
      to: payload.email,
      replyTo: owner || from,
      subject: `Re: ${payload.subject}`,
      text: replyText,
    });

    if (owner) {
      await transporter.sendMail({
        from,
        to: owner,
        replyTo: payload.email,
        subject: `[Contact form] ${payload.subject}`,
        text: `New contact form submission.\n\nName: ${payload.name}\nEmail: ${payload.email}\nSubject: ${payload.subject}\n\nMessage:\n${payload.message}\n\n---\nAuto-reply sent to visitor:\n${replyText}`,
      });
    }
  } catch (err) {
    console.error("[contact] send mail failed", err);
    return new Response("send_mail_failed", { status: 502 });
  }

  return Response.json({ ok: true });
}
