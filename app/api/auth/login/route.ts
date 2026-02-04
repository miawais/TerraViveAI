import { NextResponse } from "next/server";
import { findUserByEmail, verifyPassword } from "@/lib/auth/users";
import { createSessionForUser, setSessionCookie } from "@/lib/auth/session";

export async function POST(req: Request) {
  try {
    const { email, password } = (await req.json()) as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const user = findUserByEmail(email);
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const ok = verifyPassword(password, user);
    if (!ok) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const token = createSessionForUser(user);
    const res = NextResponse.json(
      { id: user.id, email: user.email, name: user.name ?? null },
      { status: 200 }
    );
    setSessionCookie(token);
    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Unexpected error during login. Please try again." },
      { status: 500 }
    );
  }
}

