import type { Metadata } from "next";
import GameList from "@/features/indexia/GameList";

export const metadata: Metadata = {
  title: "Games",
  description: "Choose a showdown on Indexia and bet play credits on sorting or search algorithm races.",
  alternates: {
    canonical: "/indexia",
  },
};

const Page = () => {
  return <GameList />;
};

export default Page;
