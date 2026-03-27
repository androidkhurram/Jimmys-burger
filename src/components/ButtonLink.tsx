import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "outlineLight";

const base =
  "inline-flex items-center justify-center rounded-xl px-6 py-3 text-base font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-md hover:bg-brand/90 focus-visible:outline-accent",
  secondary:
    "border-2 border-brand bg-white text-brand hover:bg-brand/5 focus-visible:outline-accent",
  outlineLight:
    "border-2 border-white/80 bg-transparent text-white hover:bg-white/10 focus-visible:outline-accent",
};

type Props = {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  onClick?: () => void;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "onClick">;

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
  external,
  onClick,
  ...rest
}: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
