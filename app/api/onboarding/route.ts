import { NextResponse } from "next/server";
import { currentUser } from "@/lib/session";
import { saveUser, type Business } from "@/lib/users";
import { getDict } from "@/lib/prefs";

const FIELDS: (keyof Business)[] = [
  "name", "website", "sector", "offer", "audience", "countries", "goal", "monthlyBudget", "tone", "reportTime",
];

export async function POST(req: Request) {
  const { t } = await getDict();
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: t.errors.session }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const business = Object.fromEntries(FIELDS.map((f) => [f, String(body[f] ?? "").slice(0, 2000)])) as Business;
  if (!business.name || !business.offer || !business.goal) {
    return NextResponse.json({ error: t.errors.brief }, { status: 400 });
  }
  const wants = body.connections ?? {};
  user.business = business;
  user.connections = {
    meta: wants.meta ? "pending" : user.connections.meta,
    google: wants.google ? "pending" : user.connections.google,
  };
  await saveUser(user);
  return NextResponse.json({ ok: true, next: "/espace" });
}
