export type ActivityOutcome = "won" | "lost" | "pending";

export interface ActivityEntry {
  bet_id: string;
  round_id: string;
  game_type: string;
  round_number: number;
  outcome: ActivityOutcome;
  net: number;
  created_at: string;
}

export interface ActivityPage {
  entries: ActivityEntry[];
  page: number;
  page_count: number;
}

export interface ActivityStats {
  played: number;
  won: number;
  lost: number;
  net: number;
}

export interface ActivityRowProps {
  entry: ActivityEntry;
}

export interface OutcomeStyle {
  label: string;
  badge: string;
  net: string;
}

export interface ActivityTableProps {
  activity: ActivityPage | null;
  page: number;
  isLoading: boolean;
  error: string;
  goToPage: (page: number) => void;
  retry: () => void;
}
