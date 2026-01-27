import Link from "next/link";

import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "ghost";
type ButtonSize = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2 text-sm transition-all duration-300 ease-spring will-change-transform overflow-hidden hover:scale-[1.02] active:scale-[0.98]";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-[var(--ink)] text-[var(--bg)] shadow-[0_10px_30px_color-mix(in_oklab,var(--ink)_18%,transparent)] hover:shadow-[0_0_25px_color-mix(in_oklab,var(--ink)_40%,transparent)]",
  ghost:
    "hairline bg-transparent text-[var(--ink)] hover:bg-[color-mix(in_oklab,var(--ink)_6%,transparent)] hover:shadow-[0_0_20px_color-mix(in_oklab,var(--ink)_15%,transparent)]",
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
      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
      <span className="relative z-20">{children}</span>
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
      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
      <span className="relative z-20">{children}</span>
    </Link>
  );
}
