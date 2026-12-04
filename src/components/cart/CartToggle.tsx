"use client";

import { Check, Plus } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart/CartProvider";

/**
 * The + on a question card: add it to the download cart, or take it out
 * (lib/cart, kept in this browser). The pill that downloads the cart is
 * /browse's CartPill there and SiteCartPill everywhere else (2026-12-04).
 * Shared by QuestionCard and the board-style cards (BoardQuestionItem).
 */
export default function CartToggle({ questionId }: { questionId: string }) {
  const cart = useCart();
  const inCart = cart.has(questionId);
  const disabled = cart.isFull && !inCart;

  function onClick() {
    if (inCart) {
      cart.remove(questionId);
      return;
    }
    if (cart.isFull) {
      toast.error(`Paper is full (${cart.limit} questions max).`);
      return;
    }
    if (cart.add(questionId)) toast.success("Added to paper");
  }

  const label = inCart ? "Remove from paper" : disabled ? "Paper is full" : "Add to paper";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={inCart}
      aria-label={label}
      title={label}
      className={cn(
        // Icon-only on phones (label hidden) so the breadcrumb keeps its width
        // and the card reads content-first; "+ Add" / "✓ Added" returns from sm: up.
        // On a phone it is a borderless round icon like the two beside it
        // (2026-11-10); from sm up, with its label, it keeps its outline.
        "inline-flex h-9 min-w-9 shrink-0 select-none items-center justify-center gap-1.5 rounded-full border border-transparent text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed sm:rounded-md sm:px-3",
        inCart
          ? "bg-primary/10 text-primary hover:bg-primary/15 sm:border-primary/40"
          : disabled
          ? "text-muted-foreground/50 sm:border-input sm:bg-background"
          : "text-foreground hover:bg-accent sm:border-input sm:bg-background"
      )}
    >
      {inCart ? (
        <>
          <Check className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">Added</span>
        </>
      ) : (
        <>
          <Plus className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">Add</span>
        </>
      )}
    </button>
  );
}
