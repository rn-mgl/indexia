"use client";

import React from "react";
import Link from "next/link";
import VisualBoard from "@/components/visualization/VisualBoard";
import { VISUAL_ALGORITHMS, VISUAL_FAMILIES, formatNotation } from "@/configs/visualization.config";
import GameShell from "@/features/indexia/GameShell";
import type { VisualFamily, VisualPreview } from "@/interfaces/visualization.interface";
import { fetchPreviews } from "@/utils/visualization.util";

type Filter = VisualFamily | "all";

const FILTERS: readonly { id: Filter; name: string }[] = [
  { id: "all", name: "All" },
  ...(Object.keys(VISUAL_FAMILIES) as VisualFamily[]).map((id) => ({ id, name: VISUAL_FAMILIES[id].name })),
];

const VisualizationList = () => {
  const [previews, setPreviews] = React.useState<readonly VisualPreview[] | null>(null);
  const [filter, setFilter] = React.useState<Filter>("all");

  React.useEffect(() => {
    let ignore = false;

    const loadPreviews = async () => {
      try {
        const loaded = await fetchPreviews();

        if (!ignore) setPreviews(loaded);
      } catch (error) {
        console.log(error);

        // The cards still work without their pictures.
        if (!ignore) setPreviews([]);
      }
    };

    loadPreviews();

    return () => {
      ignore = true;
    };
  }, []);

  const cards = VISUAL_ALGORITHMS.filter(({ family }) => filter === "all" || family === filter).map((algorithm) => {
    const preview = previews?.find(({ family, algorithm: id }) => family === algorithm.family && id === algorithm.id);

    return (
      <Link
        key={algorithm.slug}
        href={`/indexia/visualization/${algorithm.slug}`}
        className="flex w-full flex-col gap-3 rounded-xl border border-text/10 bg-surface p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50"
      >
        <div className="flex flex-row items-start justify-between gap-3">
          <div>
            <h2 className="font-header text-lg font-bold text-text">{algorithm.name}</h2>
            <p className="font-body text-xs text-text/40">{VISUAL_FAMILIES[algorithm.family].name}</p>
          </div>

          <span className="shrink-0 whitespace-nowrap rounded-full border border-text/10 bg-background px-2 py-1 font-mono text-xs text-accent">
            {formatNotation(algorithm)}
          </span>
        </div>

        <div className={`aspect-3/1 w-full overflow-hidden rounded-lg bg-background p-2 ${previews ? "" : "animate-pulse"}`}>
          {preview && (
            <div className="fade-in h-full w-full">
              <VisualBoard scene={preview} algorithm={algorithm.id} compact />
            </div>
          )}
        </div>

        <p className="font-body text-sm text-text/50">{algorithm.description}</p>
      </Link>
    );
  });

  return (
    <GameShell showTabs>
      <div className="flex h-auto w-full flex-col items-start justify-start gap-4 p-4">
        <div>
          <h1 className="font-header text-2xl font-bold text-text">Visualization</h1>
          <p className="font-body text-sm text-text/50">
            Pick an algorithm and go through it one step at a time, on your own values.
          </p>
        </div>

        <div role="group" aria-label="Filter algorithms" className="flex w-full flex-row flex-wrap gap-2">
          {FILTERS.map(({ id, name }) => (
            <button
              type="button"
              key={id}
              aria-pressed={id === filter}
              onClick={() => setFilter(id)}
              className={`rounded-full border px-3 py-1 font-body text-xs transition-colors ${id === filter ? "border-secondary bg-secondary font-bold text-background" : "border-text/10 text-text/50 hover:text-text"}`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="grid w-full grid-cols-1 gap-4 t:grid-cols-2 l-s:grid-cols-3">{cards}</div>
      </div>
    </GameShell>
  );
};

export default VisualizationList;
