import { redirect } from "next/navigation";
import { Nav } from "@/components/Nav";
import { AuthForm } from "@/components/AuthForm";
import { currentUser } from "@/lib/session";

export const metadata = { title: "Connexion · AutoAds" };

export default async function Page() {
  if (await currentUser()) redirect("/espace");
  return (<><Nav /><main className="auth"><AuthForm mode="login" /></main></>);
}
