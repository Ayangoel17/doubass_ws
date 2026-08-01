"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * shadcn/ui-style Button, retuned for this site's glass + glow language.
 * Every variant carries a press-scale micro-interaction.
 */
const buttonVariants = cva(
  "group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full text-sm font-medium tracking-tight transition-[transform,background-color,border-color,box-shadow,color] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border border-white/20 bg-white text-ink-950 shadow-[0_10px_40px_-12px_rgba(255,255,255,0.45)] hover:shadow-[0_16px_60px_-12px_rgba(255,255,255,0.6)]",
        glass:
          "border border-white/12 bg-white/[0.06] text-white backdrop-blur-xl hover:border-white/25 hover:bg-white/[0.1]",
        glow: "border border-violet-400/30 bg-gradient-to-r from-violet-500/25 via-fuchsia-500/20 to-cyan-400/25 text-white backdrop-blur-xl shadow-[0_10px_50px_-16px_rgba(139,92,246,0.9)] hover:from-violet-500/40 hover:to-cyan-400/40",
        danger:
          "border border-rose-400/40 bg-rose-500/15 text-rose-100 backdrop-blur-xl hover:bg-rose-500/25",
        ghost: "text-white/60 hover:text-white",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-6",
        lg: "h-14 px-9 text-base",
        xl: "h-16 px-12 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "glass", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Sweep a light sheen across the button on hover. */
  sheen?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, sheen = true, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {sheen && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-200 group-hover:animate-sheen group-hover:opacity-100"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
