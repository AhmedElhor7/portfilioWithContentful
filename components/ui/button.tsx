import Link from "next/link";
import type { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "group/btn relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap",
    "font-mono text-[0.75rem] font-medium tracking-[0.08em] uppercase",
    "border border-transparent transition-all duration-300 ease-[var(--ease-out-expo)]",
    "active:scale-[0.97]",
    // Light sheen that sweeps across on hover.
    "before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:skew-x-12",
    "before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent",
    "before:transition-transform before:duration-700 before:ease-[var(--ease-out-expo)] hover:before:translate-x-full",
    "outline-none select-none",
    "focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-45",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/25",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  ],
  {
    variants: {
      variant: {
        // The neon gradient shifts across the button and gains a glow on hover.
        solid:
          "bg-[image:var(--gradient-neon)] bg-[length:200%_100%] bg-left text-accent-foreground hover:bg-right hover:shadow-glow-lg",
        outline:
          "border-border-strong bg-background/40 text-ink backdrop-blur-sm hover:border-accent hover:bg-accent/10 hover:text-accent hover:shadow-glow",
        ghost: "text-ink-soft hover:text-ink hover:bg-muted",
        accent:
          "bg-accent text-accent-foreground hover:shadow-glow-lg hover:brightness-110",
        underline:
          "h-auto overflow-visible rounded-none px-0 text-ink hover:text-accent before:hidden active:scale-100 focus-visible:ring-0 focus-visible:ring-offset-0 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-[var(--ease-out-expo)] hover:after:origin-left hover:after:scale-x-100",
        link: "h-auto overflow-visible rounded-none px-0 text-accent underline-offset-4 before:hidden active:scale-100 hover:underline",
      },
      size: {
        sm: "h-8 rounded-[var(--radius-sm)] px-3",
        default: "h-10 rounded-[var(--radius-md)] px-4",
        lg: "h-12 rounded-[var(--radius-lg)] px-6 text-[0.8125rem]",
        icon: "size-10 rounded-[var(--radius-md)]",
        "icon-sm": "size-8 rounded-[var(--radius-sm)]",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "default",
    },
  },
);

export type ButtonLinkProps = VariantProps<typeof buttonVariants> & {
  /** Destination; same-origin paths and hashes use the Next.js router. */
  href: string;
  children: ReactNode;
  className?: string;
  /** Absolute http(s) destination that should open in a new tab. */
  external?: boolean;
  "aria-label"?: string;
};

/**
 * @description Navigation call to action styled as a button. Renders a Next.js
 * link for in-page routes and a plain anchor for mail and external URLs, so the
 * result always keeps native link semantics.
 * @param props Destination, variant, size and link attributes.
 * @returns The styled anchor or Next.js link.
 */
export function ButtonLink({
  href,
  children,
  className,
  variant,
  size,
  external = false,
  ...props
}: ButtonLinkProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  const routed = href.startsWith("/") || href.startsWith("#");

  if (routed) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
