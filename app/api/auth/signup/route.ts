import { NextResponse } from "next/server";
import { createUser, findUserByEmail } from "@/lib/users";
import { startSession } from "@/lib/session";
import { getDict } from "@/lib/prefs";

export async function POST(req: Request) {
  const { t } = await getDict();
  const { name, email, password } = await req.json().catch(() => ({}));
  if (!name || !email || !password) return NextResponse.json({ error: t.errors.required }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: t.errors.email }, { status: 400 });
  if (String(password).length < 8) return NextResponse.json({ error: t.errors.password }, { status: 400 });
  if (await findUserByEmail(email)) return NextResponse.json({ error: t.errors.exists }, { status: 409 });
  const user = await createUser(String(name), String(email), String(password));
  await startSession(user.email);
  return NextResponse.json({ ok: true, next: "/espace/demarrage" });
}
