/**
 * What V says about the download cart (2026-12-04), kept beside the cart's
 * code (CLAUDE.md: a button a student meets gets a V sentence). The pill is
 * components/cart/SiteCartPill (and /browse's CartPill); the + is
 * components/cart/CartToggle; the cap is lib/cart/storage CART_LIMIT.
 */
import { CART_LIMIT } from "@/lib/cart/storage";

export const CART_V_FACT = `The download cart: a + (Add) on a question card, on the PYQs chapter pages, Most Asked, /board, /review, the formula pages and /browse, adds that question to a cart kept on this device, up to ${CART_LIMIT} questions from any exams and chapters. A Paper button at the bottom right of any page then lists them (sort, remove, clear) and downloads them as one question paper and answer key, through the same gate as every download (the one free paper, then the Premium Pass); teachers get Word files and can also add the cart to a paper. The cart is not on the notes drills, mock tests or the paper editor.`;
