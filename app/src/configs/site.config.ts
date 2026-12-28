export const SITE_NAME = "Indexia";

export const SITE_DESCRIPTION =
  "Bet play credits on algorithm races. Watch sorting and search algorithms compete, pick your winner, and build your streak on Indexia.";

export const SITE_URL =
  process.env.ORIGIN || process.env.APP_URL || "https://indexia.app";

export const SITE_KEYWORDS = [
  "Indexia",
  "algorithm race",
  "sorting algorithms",
  "search algorithms",
  "binary tree search",
  "algorithm visualization",
  "coding game",
  "play credits",
];

export const GAME_NAMES: Record<string, string> = {
  sorting_showdown: "Sorting Showdown",
  binary_tree_search_time: "Fastest Time",
  binary_tree_search_lookups: "Fewest Lookups",
};
