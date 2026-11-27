import { redirect } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Onboarding } from "@/components/Onboarding";
import { currentUser } from "@/lib/session";
import { getDict } from "@/lib/prefs";

export async function generateMetadata() {
  const { t } = await getDict();
  return { title: `${t.onb.title} · AutoAds` };
}

export default async function Page() {
  const user = await currentUser();
  if (!user) redirect("/connexion");
  const { t } = await getDict();
  return (<><Nav authed /><Onboarding initial={user.business} firstName={user.name.split(" ")[0]} t={t.onb} errSave={t.errors.save} /></>);
}
