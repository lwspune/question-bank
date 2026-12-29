/**
 * Checks on the email a student types at sign-up (2026-11-29). Client-safe.
 *
 * Email sign-up now sends a code to the address, so an address that cannot
 * get mail stops at the code step anyway. These two catch the kinds we saw
 * BEFORE anything is sent:
 *  - a slip in a big provider's domain (gmail.cm, gmail.comaanurag): offered
 *    as a fix, never forced, because the list can only guess;
 *  - a temporary inbox or placeholder domain: refused, because the account
 *    loses its results email and its password reset once the inbox is gone.
 *
 * The list is short on purpose: well-known services only. A domain we are
 * not sure about stays allowed (blocking a real school's mail is worse than
 * letting one throwaway through; the code step still has to be passed).
 */

const PROVIDERS: Record<string, readonly string[]> = {
  "gmail.com": [
    "gmail.cm",
    "gmail.co",
    "gmail.con",
    "gmail.om",
    "gmail.comm",
    "gmail.cmo",
    "gmail.in",
    "gmail.c",
    "gmial.com",
    "gmai.com",
    "gamil.com",
    "gmal.com",
    "gnail.com",
    "gmaill.com",
    "gmsil.com",
    "gmali.com",
    "gimail.com",
    "gmeil.com",
    "gmail.coom",
    "gmail.vom",
    "gmail.xom",
    "gmil.com",
    "gemail.com",
    "gmail.cim",
    "12gmail.com",
  ],
  "yahoo.com": ["yahooo.com", "yaho.com", "yahoo.con", "yahoo.cm", "yhoo.com", "yahho.com", "yaahomail.com"],
  "hotmail.com": ["hotmial.com", "hotmai.com", "hotmail.con", "hotmal.com", "hotmil.com", "hotmail.cm"],
  "outlook.com": ["outlok.com", "outlook.con", "outllook.com", "outloo.com", "outlook.cm"],
  "rediffmail.com": ["rediffmail.con", "redifmail.com", "rediffmal.com", "rediffmail.cm"],
  "icloud.com": ["iclod.com", "icloud.con", "icoud.com", "icloud.cm"],
};

const TYPO_TO_PROVIDER = new Map<string, string>(
  Object.entries(PROVIDERS).flatMap(([right, wrongs]) => wrongs.map((w) => [w, right] as const)),
);

function splitEmail(email: string): { local: string; domain: string } | null {
  const trimmed = email.trim();
  const at = trimmed.lastIndexOf("@");
  if (at <= 0 || at === trimmed.length - 1 || /\s/.test(trimmed)) return null;
  return { local: trimmed.slice(0, at), domain: trimmed.slice(at + 1).toLowerCase() };
}

/**
 * The corrected address when the domain looks like a slip of a big provider
 * ("riya@gmail.cm" -> "riya@gmail.com"), else null. The name before the @ is
 * kept exactly as typed.
 */
export function suggestEmailFix(email: string): string | null {
  const parts = splitEmail(email);
  if (!parts) return null;
  const { local, domain } = parts;
  if (domain in PROVIDERS) return null;
  const fixed = TYPO_TO_PROVIDER.get(domain);
  if (fixed) return `${local}@${fixed}`;
  // "gmail.comaanurag": the right domain with something run on after it.
  for (const right of Object.keys(PROVIDERS)) {
    if (domain.startsWith(right) && domain.length > right.length && !domain.startsWith(`${right}.`)) {
      return `${local}@${right}`;
    }
  }
  return null;
}

/** Temporary inbox services and placeholder domains. Subdomains match too. */
const DISPOSABLE_DOMAINS: ReadonlySet<string> = new Set([
  // temporary inboxes
  "mailinator.com",
  "yopmail.com",
  "yopmail.net",
  "guerrillamail.com",
  "guerrillamail.net",
  "guerrillamail.org",
  "guerrillamailblock.com",
  "sharklasers.com",
  "grr.la",
  "pokemail.net",
  "spam4.me",
  "10minutemail.com",
  "10minutemail.net",
  "temp-mail.org",
  "temp-mail.io",
  "tempmail.com",
  "tempmail.net",
  "tempmailo.com",
  "tempail.com",
  "tempr.email",
  "throwawaymail.com",
  "trashmail.com",
  "trashmail.net",
  "dispostable.com",
  "maildrop.cc",
  "getnada.com",
  "nada.email",
  "mohmal.com",
  "emailondeck.com",
  "fakeinbox.com",
  "mintemail.com",
  "mailnesia.com",
  "mytemp.email",
  "moakt.com",
  "burnermail.io",
  "emailnator.com",
  "inboxkitten.com",
  "mail.tm",
  "mail.gw",
  "dropmail.me",
  "1secmail.com",
  "1secmail.net",
  "1secmail.org",
  "minuteinbox.com",
  "spamgourmet.com",
  "mailcatch.com",
  "tempinbox.com",
  "discard.email",
  "33mail.com",
  "fakemail.net",
  // placeholders that are nobody's inbox
  "test.com",
  "test1.com",
  "example.com",
  "example.org",
  "example.net",
  "email.com.test",
]);

const RESERVED_TLDS = [".test", ".example", ".invalid", ".localhost", ".local"];

export function isDisposableEmail(email: string): boolean {
  const parts = splitEmail(email);
  if (!parts) return false;
  const { domain } = parts;
  if (RESERVED_TLDS.some((tld) => domain.endsWith(tld))) return true;
  const labels = domain.split(".");
  for (let i = 0; i < labels.length - 1; i++) {
    if (DISPOSABLE_DOMAINS.has(labels.slice(i).join("."))) return true;
  }
  return false;
}
