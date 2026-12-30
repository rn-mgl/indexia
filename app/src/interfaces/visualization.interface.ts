import type { FleetFrame } from "@/interfaces/fleet.interface";
import type { MazeFrame, MazeRoundInput } from "@/interfaces/maze.interface";
import type { RouteCity, RouteFrame } from "@/interfaces/route.interface";
import type { SearchFrame, SearchTreeNode } from "@/interfaces/search.interface";
import type { SnakeFrame } from "@/interfaces/snake.interface";
import type { SortFrame } from "@/interfaces/sorting.interface";

export interface SortingValues {
  readonly values: readonly number[];
}

export interface SearchValues {
  readonly values: readonly number[];
  readonly target: number;
  readonly weights: readonly number[];
  // Worked out by the server from the values above.
  readonly tree: readonly SearchTreeNode[];
}

export type MazeValues = Pick<MazeRoundInput, "cols" | "rows" | "walls" | "start_index" | "goal_index">;

export interface SnakeValues {
  readonly cols: number;
  readonly rows: number;
  readonly body: readonly number[];
  readonly foods: readonly number[];
}

export interface FleetValues {
  readonly cols: number;
  readonly rows: number;
  readonly ships: readonly (readonly number[])[];
}

export interface TilesValues {
  readonly board: readonly number[];
}

export interface RouteValues {
  readonly cities: readonly RouteCity[];
}

export interface TrackedTile {
  readonly id: number;
  readonly cell: number;
  readonly value: number;
  readonly merged: boolean;
}

export interface VisualTilesFrame {
  readonly tiles: readonly TrackedTile[];
  readonly score: number;
}

interface FamilyData {
  sorting: { input: SortingValues; frame: SortFrame };
  search: { input: SearchValues; frame: SearchFrame };
  maze: { input: MazeValues; frame: MazeFrame };
  snake: { input: SnakeValues; frame: SnakeFrame };
  fleet: { input: FleetValues; frame: FleetFrame };
  tiles: { input: TilesValues; frame: VisualTilesFrame };
  route: { input: RouteValues; frame: RouteFrame };
}

export type VisualFamily = keyof FamilyData;

export interface VisualOption {
  readonly label: string;
  readonly value: string;
  readonly picked: boolean;
}

export interface VisualStep<Frame> {
  readonly frame: Frame;
  readonly title: string;
  readonly text: string;
  readonly options?: readonly VisualOption[];
}

export type VisualValues = {
  [Family in VisualFamily]: { family: Family; input: FamilyData[Family]["input"] };
}[VisualFamily];

export type VisualRun = {
  [Family in VisualFamily]: {
    family: Family;
    input: FamilyData[Family]["input"];
    steps: readonly VisualStep<FamilyData[Family]["frame"]>[];
  };
}[VisualFamily];

// One picture: the values, where the algorithm is now and where it just was.
export type VisualScene = {
  [Family in VisualFamily]: {
    family: Family;
    input: FamilyData[Family]["input"];
    frame: FamilyData[Family]["frame"];
    previous?: FamilyData[Family]["frame"];
  };
}[VisualFamily];

export type VisualPreview = VisualScene & { algorithm: string };

export interface VisualAlgorithm {
  slug: string;
  family: VisualFamily;
  id: string;
  name: string;
  description: string;
  average: string;
  worst: string;
  memory: string;
  // What one run of the notation covers, such as a move. Empty for a full run.
  per?: string;
  note?: string;
}

export interface LegendItem {
  label: string;
  colorClassName: string;
}

export interface BoardProps<Family extends VisualFamily> {
  input: FamilyData[Family]["input"];
  frame: FamilyData[Family]["frame"];
  previous?: FamilyData[Family]["frame"];
  // Leaves out the labels that would be too small to read on a card.
  compact?: boolean;
}

export interface EditorProps<Input> {
  input: Input;
  algorithm: string;
  isBusy: boolean;
  onSubmit: (input: unknown) => void;
  onReset: () => void;
}
