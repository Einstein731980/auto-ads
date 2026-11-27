import { redirect } from "next/navigation";
import { Nav } from "@/components/Nav";
import { AuthForm } from "@/components/AuthForm";
import { currentUser } from "@/lib/session";
import { getDict } from "@/lib/prefs";

export async function generateMetadata() {
  const { t } = await getDict();
  return { title: `${t.auth.titleSignup} · AutoAds` };
}

export default async function Page() {
  if (await currentUser()) redirect("/espace");
  const { t } = await getDict();
  return (<><Nav /><main className="auth"><AuthForm mode="signup" t={t.auth} /></main></>);
}
