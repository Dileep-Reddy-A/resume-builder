/**
 * Barrel export for shared types.
 */

export type * from "./resume";

// Generic result type for operations that can fail with a known error.
// Prefer this over throwing in application services so callers handle errors explicitly.
export type Result<T, E extends Error = Error> =
  { success: true; data: T } | { success: false; error: E };

// Server Action return type — discriminated union consumed by useActionState.
export type ActionResult<T = void> =
  | { status: "success"; data: T; message?: string }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[]> };
