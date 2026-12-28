import { GameProvider } from "@/contexts/GameProvider";

const GameLayout = async (
  props: LayoutProps<"/indexia/[game_type]/[round_id]">,
) => {
  const params = await props.params;

  return (
    <GameProvider key={params.round_id} gameType={params.game_type} roundId={params.round_id}>
      {props.children}
    </GameProvider>
  );
};

export default GameLayout;
