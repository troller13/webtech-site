import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex w-full max-w-[737px] flex-col gap-4 ${alignment} ${className}`}>
      <Reveal y={20} duration={0.7}>
        <p className="text-lg font-medium text-grey">{eyebrow}</p>
      </Reveal>
      <MaskReveal delay={0.08} className="w-full">
        <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl sm:leading-[1.35]">
          {title}
        </h2>
      </MaskReveal>
    </div>
  );
}
