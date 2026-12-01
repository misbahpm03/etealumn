import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-linear-to-b from-brand-500 to-brand-700 text-white shadow-glow ring-1 ring-inset ring-white/15 hover:-translate-y-px hover:from-brand-500 hover:to-brand-600 active:translate-y-0",
  secondary:
    "border border-zinc-200 bg-white text-zinc-900 shadow-soft hover:-translate-y-px hover:border-brand-300 hover:text-brand-700 active:translate-y-0",
  ghost: "text-zinc-700 hover:bg-brand-50 hover:text-brand-700",
  danger:
    "bg-linear-to-b from-red-600 to-red-700 text-white shadow-soft ring-1 ring-inset ring-white/10 hover:from-red-500 hover:to-red-600",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 rounded-lg px-3 text-sm",
  md: "h-10 rounded-xl px-4 text-sm",
  lg: "h-12 rounded-xl px-6 text-base",
};

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonProps = ButtonBaseProps &
  (
    | ({ href: string } & Omit<
        React.AnchorHTMLAttributes<HTMLAnchorElement>,
        "href" | "className" | "children"
      >)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

/**
 * Button primitive. Renders a Next.js Link when `href` is provided,
 * otherwise a native button. Always keyboard-focusable with a visible ring.
 */
export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 font-semibold whitespace-nowrap transition-all duration-200",
    "focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:outline-none",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = props;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
