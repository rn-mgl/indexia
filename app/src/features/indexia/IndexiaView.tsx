"use client";

import { useGame } from "@/contexts/GameProvider";
import Header from "@/features/indexia/Header";
import SearchShowdown from "@/features/indexia/SearchShowdown";
import SortShowdown from "@/features/indexia/SortShowdown";

const IndexiaView = () => {
  const { round } = useGame();

  const content = (() => {
    switch (round.game_type) {
      case "binary_tree_search_time":
      case "binary_tree_search_lookups":
        return <SearchShowdown />;
      case "sorting_showdown":
      default:
        return <SortShowdown />;
    }
  })();

  return (
    <div className="flex flex-col items-center justify-start w-full h-full">
      <div className="w-full h-full flex flex-col items-center justify-start">
        <div className="w-full h-full max-w-(--breakpoint-l-s) flex flex-col items-center justify-start relative">
          <div className="aspect-square w-full max-w-96 bg-surface rounded-full absolute blur-3xl -z-10"></div>

          <Header />

          <div className="flex flex-col items-start justify-between gap-8 p-4 w-full h-auto">
            {content}
          </div>
        </div>

        <div className="aspect-square w-full max-w-72 bg-primary/5 rounded-full bottom-0 right-0 absolute blur-3xl -z-10"></div>
      </div>
    </div>
  );
};

export default IndexiaView;
