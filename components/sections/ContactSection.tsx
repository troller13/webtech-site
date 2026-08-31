"use client";

import { useState, FormEvent } from "react";
import Reveal from "@/components/Reveal";
import Stagger from "@/components/Stagger";
import Button from "@/components/Button";
import { PinIcon } from "@/components/icons/Icons";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const fieldClasses =
  "w-full rounded-lg border border-line bg-white/[0.03] px-[18px] py-[15px] text-base text-white placeholder:text-grey outline-none transition-colors duration-200 focus:border-white";

export default function ContactSection() {
  const { lang, t } = useLanguage();
  const { heading, form, getInTouch, getInTouchSubtitle, offices } = t.contact;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const data = new FormData(e.currentTarget);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      subject: String(data.get("subject") || ""),
      message: String(data.get("message") || ""),
      lang,
    };

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`contact request failed: ${res.status}`);
      setStatus("sent");
      e.currentTarget.reset();
    } catch (err) {
      console.error("[contact] submit failed", err);
      setStatus("error");
    }
  }

  return (
    <section className="bg-bg px-6 py-20 sm:px-10 lg:px-[72px] lg:py-[120px]">
      <div className="mx-auto flex max-w-[1296px] flex-col gap-16 lg:flex-row lg:gap-6">
        <div className="flex w-full flex-col gap-12 lg:w-[636px]">
          <Reveal y={30}>
            <h2 className="font-display max-w-[452px] text-3xl leading-tight text-white sm:text-4xl sm:leading-[44px]">
              {heading}
            </h2>
          </Reveal>

          <Reveal y={30} delay={0.08}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input required name="name" type="text" placeholder={form.name} className={fieldClasses} />
              <input required name="email" type="email" placeholder={form.email} className={fieldClasses} />
              <input required name="subject" type="text" placeholder={form.subject} className={fieldClasses} />
              <textarea
                required
                name="message"
                placeholder={form.message}
                rows={5}
                className={`${fieldClasses} resize-none`}
              />
              <div className="mt-2">
                <Button type="submit">
                  {status === "sending" ? form.sending : status === "sent" ? form.sent : form.send}
                </Button>
              </div>
              {status === "sent" && <p className="text-sm text-grey">{form.sentNote}</p>}
              {status === "error" && <p className="text-sm text-red-400">{form.error}</p>}
            </form>
          </Reveal>
        </div>

        <div className="flex w-full flex-col gap-12 lg:w-[636px] lg:pl-9">
          <div className="flex flex-col gap-6">
            <Reveal y={20} duration={0.6}>
              <p className="text-xl font-medium tracking-wide text-white sm:text-2xl">{getInTouch}</p>
            </Reveal>
            <Reveal y={24} delay={0.05}>
              <p className="max-w-[452px] text-lg leading-8 text-white sm:text-[22px]">
                {getInTouchSubtitle}
              </p>
            </Reveal>
          </div>

          <Stagger
            className="grid grid-cols-1 gap-10 sm:grid-cols-2"
            itemSelector=":scope > div"
          >
            {offices.map((office) => (
              <div key={office.title} className="flex flex-col gap-6">
                <div className="flex size-[50px] items-center justify-center rounded-full border border-line">
                  <PinIcon className="size-6 text-white" />
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-lg font-medium tracking-wide text-white">{office.title}</p>
                  <p className="max-w-[220px] text-base leading-6 text-grey">{office.address}</p>
                </div>
              </div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
