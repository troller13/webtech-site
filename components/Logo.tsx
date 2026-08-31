import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`font-display text-xl font-semibold tracking-tight text-white ${className}`}
      aria-label="WebTech — Home"
    >
      Web<span className="text-grey">Tech</span>
    </Link>
  );
}
