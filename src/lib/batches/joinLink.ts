import { SITE_URL } from "@/lib/brand";
import { formatJoinCode } from "./joinCode";

/** The class join link a teacher shares: /join/ABCD-2345. */
export const joinPath = (code: string): string => `/join/${formatJoinCode(code)}`;
export const joinHref = (code: string): string => `${SITE_URL}${joinPath(code)}`;

/** The WhatsApp message that carries it. */
export function joinMessage(i: { orgName: string; batchName: string; code: string }): string {
  return `Join ${i.batchName} (${i.orgName}) on PYQ Vault to get your homework there:\n${joinHref(i.code)}`;
}
