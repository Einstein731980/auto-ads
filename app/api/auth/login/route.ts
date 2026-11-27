import { NextResponse } from "next/server";
import { findUserByEmail, verifyPassword } from "@/lib/users";
import { startSession } from "@/lib/session";
import { getDict } from "@/lib/prefs";

export async function POST(req: Request) {
  const { t } = await getDict();
  const { email, password } = await req.json().catch(() => ({}));
  const user = email ? await findUserByEmail(String(email)) : null;
  if (!user || !(await verifyPassword(String(password ?? ""), user.passwordHash))) {
    return NextResponse.json({ error: t.errors.login }, { status: 401 });
  }
  await startSession(user.email);
  return NextResponse.json({ ok: true, next: user.business ? "/espace" : "/espace/demarrage" });
}
