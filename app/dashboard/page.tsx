import { redirect } from "next/navigation";
import { env } from "../../lib/env";
import { createClient } from "../../lib/supabase/server";
import DashboardUI from "./DashboardUI";

export default async function DashboardPage() {
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    redirect("/sign-in");
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in");
  }

  return <DashboardUI user={user} />;
}