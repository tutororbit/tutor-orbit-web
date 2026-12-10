import type { ApiErrorBody } from "@/types/common";

/** Shape every mutation returns to the UI. Mirrors the API error body so Phase 2 can pass it through. */
export type ActionResult<T = undefined> = ({ ok: true } & (T extends undefined ? object : { data: T })) | ({ ok: false } & ApiErrorBody);

export const fail = (message: string, errors?: Record<string, string[]>): { ok: false } & ApiErrorBody => ({
  ok: false,
  message,
  ...(errors ? { errors } : {}),
});
