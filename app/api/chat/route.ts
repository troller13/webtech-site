import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt } from "@/lib/chat/systemPrompt";
import type { Lang } from "@/lib/i18n/translations";

export const runtime = "nodejs";

const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5";
const MAX_TURNS = 20;
const MAX_MESSAGE_CHARS = 2000;
type ChatMessage = { role: "user" | "assistant"; content: string };

function isValidMessage(m: unknown): m is ChatMessage {
  if (!m || typeof m !== "object") return false;
  const msg = m as Record<string, unknown>;
  return (
    (msg.role === "user" || msg.role === "assistant") &&
    typeof msg.content === "string" &&
    msg.content.trim().length > 0 &&
    msg.content.length <= MAX_MESSAGE_CHARS
  );
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response("missing_api_key", { status: 503 });
  }

  let body: { messages?: unknown; lang?: unknown };
  try {
    body = await req.json();
  } catch {
    return new Response("invalid_json", { status: 400 });
  }

  const lang: Lang = body.lang === "en" ? "en" : "ro";
  const rawMessages = Array.isArray(body.messages) ? body.messages : [];
  const messages = rawMessages.filter(isValidMessage).slice(-MAX_TURNS);

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return new Response("invalid_messages", { status: 400 });
  }

  const anthropic = new Anthropic();
  const encoder = new TextEncoder();

  let stream: ReturnType<Anthropic["messages"]["stream"]>;
  try {
    stream = anthropic.messages.stream({
      model: MODEL,
      max_tokens: 1024,
      output_config: { effort: "medium" },
      system: buildSystemPrompt(lang),
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });
  } catch {
    return new Response("stream_init_failed", { status: 502 });
  }

  const readable = new ReadableStream<Uint8Array>({
    start(controller) {
      let settled = false;
      stream.on("text", (delta: string) => {
        if (settled) return;
        controller.enqueue(encoder.encode(delta));
      });
      stream.on("end", () => {
        if (settled) return;
        settled = true;
        controller.close();
      });
      stream.on("error", (err: Error) => {
        if (settled) return;
        settled = true;
        console.error("[chat] stream error", err);
        controller.error(err);
      });
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
