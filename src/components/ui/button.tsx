import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    // DESIGN_SPEC.md Rule 2 keeps four types: Primary = `brand`, Secondary =
    // `outline`, Tertiary = `tertiary`, Icon = `ghost` + size `iconTap`.
    // `default` (the navy fill, also what a Button with no variant gets),
    // `secondary`, `link` and `brandOutline` are retired: existing uses come
    // down page by page and tests/design-ratchet.test.ts stops new ones.
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        brand: "bg-brand text-brand-foreground hover:bg-brand/90",
        // A blue action that sits under a solid brand button (a mock's Start)
        // and must not compete with it.
        brandOutline:
          "border border-brand bg-background text-brand-accent hover:bg-brand/10",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // Rule 2 Tertiary: blue text (and an icon), no box.
        tertiary: "text-brand-accent underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
        // Rule 2 Icon: a 44 x 44 tap area (Rule 10). Give it an aria-label.
        iconTap: "h-11 w-11 p-0",
        // A long label wraps onto a second line instead of running off a
        // phone screen. Icons inside need `shrink-0`.
        wrap: "min-h-10 h-auto whitespace-normal px-4 py-2 text-left",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
