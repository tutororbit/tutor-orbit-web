// Session helpers (server only). Phase 1: an httpOnly mock cookie. Phase 2: Laravel Sanctum's session cookie,
// checked by calling GET /api/v1/me with the incoming cookies.
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Session } from "@/types/account";

export const SESSION_COOKIE = "to_session";

export async function getSession(): Promise<Session | null> {
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  const match = value ? /^mock:(\d+)$/.exec(value) : null;
  return match ? { teacher_id: Number(match[1]), role: "teacher" } : null;
}

/** For dashboard pages and actions: redirects to login when there is no teacher session. */
export async function requireTeacher(): Promise<Session> {
  const session = await getSession();
  if (!session || session.role !== "teacher") redirect("/account/login");
  return session;
}

export async function setSessionCookie(teacherId: number) {
  (await cookies()).set(SESSION_COOKIE, `mock:${teacherId}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSessionCookie() {
  (await cookies()).delete(SESSION_COOKIE);
}
