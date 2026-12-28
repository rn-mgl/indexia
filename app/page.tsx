import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "@/configs/env.config";
import { SITE_NAME } from "@/configs/site.config";
import Hero from "@/features/landing/Hero";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Bet on Algorithm Races`,
  description:
    "Watch algorithms race in real time. Bet play credits on sorting, search and maze showdowns, then see the winner revealed on Indexia.",
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const cookieStore = await cookies();
  const cookie = cookieStore.toString();

  if (cookie) {
    const response = await fetch(`${env.SERVER_URL}/user/me`, {
      headers: { cookie },
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    }).catch(() => null);

    if (response?.ok) {
      redirect("/indexia");
    }
  }

  return (
    <div className="flex flex-col items-center justify-start w-full  h-full">
      <Hero />
    </div>
  );
}
