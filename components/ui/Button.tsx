import Link from "next/link";

import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "ghost";
type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2 text-sm transition will-change-transform";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-[var(--ink)] text-[var(--bg)] shadow-[0_10px_30px_color-mix(in_oklab,var(--ink)_18%,transparent)] hover:translate-y-[-1px] active:translate-y-0",
  ghost:
    "hairline bg-transparent text-[var(--ink)] hover:bg-[color-mix(in_oklab,var(--ink)_6%,transparent)]",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-10",
  lg: "h-12 px-7 text-[0.95rem]",
};

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], "focus-visible:translate-y-0", className)}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  className,
  variant = "primary",
  size = "md",
  href,
  ...props
}: Omit<React.ComponentProps<typeof Link>, "className" | "href"> & {
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href: string;
}) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], className)} href={href} {...props}>
      {children}
    </Link>
  );
}
