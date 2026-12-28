import type { Metadata } from "next";
import { getGameName } from "@/configs/game.config";
import IndexiaView from "@/features/indexia/IndexiaView";

export async function generateMetadata(
  props: PageProps<"/indexia/[game_type]/[round_id]">,
): Promise<Metadata> {
  const params = await props.params;
  const gameName = getGameName(params.game_type);

  return {
    title: `${gameName} Round`,
    description: `Place a play-credit bet and watch the ${gameName} algorithm race on Indexia.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

const Page = () => {
  return <IndexiaView />;
};

export default Page;
