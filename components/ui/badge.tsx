import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border font-mono text-[0.6875rem] leading-none font-medium tracking-[0.12em] uppercase backdrop-blur-sm transition-[color,border-color,box-shadow,background-color] duration-300",
  {
    variants: {
      variant: {
        default:
          "border-border-strong text-ink-soft hover:border-accent hover:text-accent hover:shadow-glow",
        accent: "border-accent/30 bg-accent-soft text-accent",
        solid:
          "border-transparent bg-[image:var(--gradient-neon)] text-accent-foreground shadow-glow",
        outline:
          "border-border text-muted-foreground hover:border-accent/60 hover:text-accent",
      },
      size: {
        default: "px-2.5 py-1",
        sm: "px-2 py-0.5 text-[0.625rem]",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

/**
 * @description Small label used for technologies and the featured marker.
 * @param props Variant, size, classes and span attributes.
 * @returns The badge element.
 */
function Badge({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Badge };
