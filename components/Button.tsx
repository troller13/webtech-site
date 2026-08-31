import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";
import MagneticWrap from "@/components/MagneticWrap";

type BaseProps = {
  children: React.ReactNode;
  className?: string;
  icon?: boolean;
  size?: "sm" | "md";
};

type LinkButtonProps = BaseProps & {
  href: string;
  onClick?: never;
  type?: never;
};

type ClickButtonProps = BaseProps & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
};

type ButtonProps = LinkButtonProps | ClickButtonProps;

const base =
  "group inline-flex items-center justify-center gap-3 rounded-lg border border-white/90 font-medium tracking-[0.02em] text-white transition-all duration-300 hover:bg-white hover:text-black active:scale-[0.97]";

const sizes = {
  sm: "px-6 py-3 text-base",
  md: "px-9 py-4 text-base",
};

export default function Button({
  children,
  href,
  onClick,
  type = "button",
  className = "",
  icon = true,
  size = "md",
}: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRightIcon className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      )}
    </>
  );

  return (
    <MagneticWrap strength={0.25}>
      {href ? (
        <Link href={href} className={classes}>
          {content}
        </Link>
      ) : (
        <button type={type} onClick={onClick} className={classes}>
          {content}
        </button>
      )}
    </MagneticWrap>
  );
}

export function CircleButton({
  onClick,
  href,
  direction = "right",
  disabled,
  ariaLabel,
}: {
  onClick?: () => void;
  href?: string;
  direction?: "left" | "right";
  disabled?: boolean;
  ariaLabel: string;
}) {
  const classes =
    "flex size-[50px] shrink-0 items-center justify-center rounded-full border border-grey text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white";

  const icon = (
    <ArrowRightIcon
      className={`size-[30px] transition-transform duration-300 ${direction === "left" ? "rotate-180" : ""}`}
    />
  );

  const button = href ? (
    <Link href={href} aria-label={ariaLabel} className={classes}>
      {icon}
    </Link>
  ) : (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={ariaLabel} className={classes}>
      {icon}
    </button>
  );

  if (disabled) return button;

  return <MagneticWrap strength={0.4}>{button}</MagneticWrap>;
}
