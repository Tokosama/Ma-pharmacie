import { cookies } from "next/headers";
import { HomeClient } from "@/components/HomeClient";
import { WELCOME_COOKIE } from "@/lib/welcome";

export default async function Home() {
  const cookieStore = await cookies();
  const hasSeenWelcome = cookieStore.has(WELCOME_COOKIE);

  return <HomeClient initialView={hasSeenWelcome ? "map" : "welcome"} />;
}