import type { AlgorithmOption } from "@/interfaces/game.interface";
import type {
  VisualDetails,
  VisualAlgorithm,
  VisualFamily,
  VisualPreview,
  VisualRun,
} from "@/interfaces/visualization.interface";
import { requestApi } from "@/utils/api.util";

export const fetchPreviews = async (): Promise<readonly VisualPreview[]> => {
  const { previews } = await requestApi<{ previews: readonly VisualPreview[] }>("/api/visualization");

  return previews;
};

// Runs on the default values when no input is given.
export const fetchRun = async (family: VisualFamily, algorithm: string, input?: unknown): Promise<VisualRun> => {
  const run = await requestApi<Omit<VisualRun, "family">>(`/api/visualization/${family}/${algorithm}`, "POST", { input });

  return { ...run, family } as VisualRun;
};

const getStorageKey = (family: VisualFamily) => `indexia:visualization:${family}`;

// The last values are kept per kind of problem, so switching from one sorting
// algorithm to another compares them on the same list. Storage can be blocked,
// in which case every visit starts with the defaults.
export const loadValues = (family: VisualFamily): unknown => {
  try {
    return JSON.parse(localStorage.getItem(getStorageKey(family)) ?? "null") ?? undefined;
  } catch {
    return undefined;
  }
};

export const saveValues = (family: VisualFamily, input: unknown) => {
  try {
    localStorage.setItem(getStorageKey(family), JSON.stringify(input));
  } catch (error) {
    console.log(error);
  }
};

export const clearValues = (family: VisualFamily) => {
  try {
    localStorage.removeItem(getStorageKey(family));
  } catch (error) {
    console.log(error);
  }
};

// Anything that isn't a number is sent as null, which the server explains.
export const parseNumbers = (text: string): number[] =>
  text
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map(Number);

// Names come from the games, so an algorithm is called the same everywhere.
export const describeAlgorithms = <Id extends string>(
  family: VisualFamily,
  options: readonly AlgorithmOption<Id>[],
  details: Record<Id, VisualDetails>
): VisualAlgorithm[] => options.map(({ id, label }) => ({
  slug: `${family}-${id.replaceAll("_", "-")}`,
  family,
  id,
  name: label,
  ...details[id],
}));

export const formatNotation = ({ average, per }: Pick<VisualAlgorithm, "average" | "per">) => per ? `${average} / ${per}` : average;
