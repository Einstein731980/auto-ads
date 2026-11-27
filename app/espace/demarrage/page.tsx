import { redirect } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Onboarding } from "@/components/Onboarding";
import { currentUser } from "@/lib/session";

export const metadata = { title: "Démarrage · AutoAds" };

export default async function Page() {
  const user = await currentUser();
  if (!user) redirect("/connexion");
  return (<><Nav authed /><Onboarding initial={user.business} firstName={user.name.split(" ")[0]} /></>);
}
