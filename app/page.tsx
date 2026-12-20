import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "@/configs/env.config";
import Hero from "@/features/landing/Hero";

export default async function Home() {
  const cookieStore = await cookies();
  const cookie = cookieStore.toString();

  if (cookie) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1500);

    const response = await fetch(`${env.SERVER_URL}/user/me`, {
      headers: { cookie },
      cache: "no-store",
      signal: controller.signal,
    }).catch(() => null);

    clearTimeout(timeoutId);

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
