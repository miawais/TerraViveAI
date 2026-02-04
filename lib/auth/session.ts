import crypto from "crypto";
import { cookies } from "next/headers";
import { findUserById, type User } from "./users";

const SESSION_COOKIE = "terravive_session";

interface SessionPayload {
  sub: string;
  email: string;
  exp: number; // seconds since epoch
}

function getSecret(): string {
  const env = process.env.AUTH_SECRET || process.env.GROQ_API_KEY;
  return env || "dev-insecure-secret-change-me";
}

function base64url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

export function signSession(payload: SessionPayload): string {
  const body = base64url(JSON.stringify(payload));
  const secret = getSecret();
  const signature = crypto.createHmac("sha256", secret).update(body).digest();
  const sig = base64url(signature);
  return `${body}.${sig}`;
}

export function verifySession(token: string | undefined | null): SessionPayload | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const secret = getSecret();
  const expected = base64url(crypto.createHmac("sha256", secret).update(body).digest());
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(body, "base64").toString("utf8")) as SessionPayload;
    if (!payload.exp || payload.exp * 1000 < Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function createSessionForUser(user: User, daysValid = 7): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const exp = nowSec + daysValid * 24 * 60 * 60;
  return signSession({ sub: user.id, email: user.email, exp });
}

export function getCurrentUser(): User | null {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const payload = verifySession(token);
  if (!payload) return null;
  const user = findUserById(payload.sub);
  return user ?? null;
}

export function clearSessionCookie() {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export function setSessionCookie(token: string) {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
    secure: process.env.NODE_ENV === "production",
  });
}

