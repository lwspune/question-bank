/**
 * The data API's error codes, statuses and messages: the partner guide's
 * table (https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX), plus
 * licence_suspended and snapshot_not_ready. Every failure goes out in one envelope.
 */
export const DATA_API_ERRORS = {
  bad_request: { status: 400, message: "A parameter is missing or wrong." },
  invalid_key: { status: 401, message: "The key is wrong or missing. Send it as: Authorization: Bearer <key>." },
  key_cancelled: { status: 401, message: "This key was cancelled. Make a new one in the portal." },
  exam_not_licensed: { status: 403, message: "Your licence does not cover this exam." },
  licence_ended: { status: 403, message: "Access to this exam has ended. Delete its data." },
  licence_suspended: { status: 403, message: "Access is paused. Keep your data and contact hello@pyqvault.com." },
  language_not_licensed: { status: 403, message: "Your licence does not include this language." },
  outside_sync_window: { status: 403, message: "The changes feed works only from 01:00 to 04:00 IST. Try again tonight." },
  not_found: { status: 404, message: "No such question, or it left your licence." },
  no_translations: { status: 404, message: "This exam has no questions in this language, so there is no file." },
  cursor_expired: { status: 410, message: "The cursor is older than 90 days. Load a fresh snapshot." },
  rate_limited: { status: 429, message: "More than 60 calls in a minute. Wait the seconds given in Retry-After." },
  daily_limit: { status: 429, message: "Today's limit for this call is used up. It resets at 00:00 IST." },
  server_error: { status: 500, message: "Something went wrong on our side. Retry after a short wait." },
  snapshot_not_ready: { status: 503, message: "This exam's first copy has not been built yet. It is built tonight at about 00:30 IST." },
} as const;

export type DataApiErrorCode = keyof typeof DATA_API_ERRORS;

export function isDataApiErrorCode(code: unknown): code is DataApiErrorCode {
  return typeof code === "string" && Object.prototype.hasOwnProperty.call(DATA_API_ERRORS, code);
}

export function errorStatus(code: DataApiErrorCode): number {
  return DATA_API_ERRORS[code].status;
}

export function errorBody(code: DataApiErrorCode, message?: string) {
  return { ok: false as const, error: { code, message: message ?? DATA_API_ERRORS[code].message } };
}
