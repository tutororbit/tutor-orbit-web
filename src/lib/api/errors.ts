import type { ApiErrorBody } from "@/types/common";

/** Thrown by lib/api functions for non-2xx responses (Phase 2) or mock failures. */
export class ApiError extends Error {
  readonly status: number;
  readonly errors?: ApiErrorBody["errors"];

  constructor(status: number, body: ApiErrorBody) {
    super(body.message);
    this.name = "ApiError";
    this.status = status;
    this.errors = body.errors;
  }
}
