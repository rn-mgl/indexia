"use client";

import SearchAnimation from "@/components/search/SearchAnimation";
import { SEARCH_ALGORITHM_OPTIONS } from "@/configs/search.config";
import Showdown from "@/features/indexia/Showdown";
import { useGame } from "@/hooks/game.hook";
import { formatDuration } from "@/utils/round.util";

const SearchShowdown = () => {
  const { round, results } = useGame();

  const isLookups = round.game_type === "binary_tree_search_lookups";
  const isSearchResult =
    results?.game_type === "binary_tree_search_time" || results?.game_type === "binary_tree_search_lookups";

  return (
    <Showdown
      options={SEARCH_ALGORITHM_OPTIONS[isLookups ? "lookups" : "time"]}
      results={isSearchResult ? results : null}
      highlight={isLookups ? "sharpest" : "fastest"}
      noun="search"
      description={
        isLookups
          ? "Four algorithms. One binary tree. Back the one that finds the target in the fewest node lookups."
          : "Four algorithms. One binary tree. Back the one that finds the target node first."
      }
      summary={isLookups ? "Fewest lookups wins" : "Fastest time wins"}
      judgingMessage="Running every search on the same tree."
      getMetric={(result) => (isLookups ? result.visited_count : result.duration_ms)}
      formatMetric={(result) => (isLookups ? `${result.visited_count} lookups` : formatDuration(result.duration_ms))}
      renderAnimation={({ input, result, durationMs, isWinner, onFinish }) => (
        <SearchAnimation
          tree={input.tree}
          rootId={input.root_id}
          targetId={input.target_id}
          frames={result.frames}
          durationMs={durationMs}
          onFinish={onFinish}
          doneColorClassName={isWinner ? "bg-accent" : "bg-primary"}
        />
      )}
    />
  );
};

export default SearchShowdown;
