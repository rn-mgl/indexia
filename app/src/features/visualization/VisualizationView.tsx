"use client";

import React from "react";
import Link from "next/link";
import BusyLabel from "@/components/form/BusyLabel";
import { findAlgorithm, VISUAL_FAMILIES } from "@/configs/visualization.config";
import GameShell from "@/features/indexia/GameShell";
import StepPlayer from "@/features/visualization/StepPlayer";
import ValuesEditor from "@/features/visualization/ValuesEditor";
import type { NumberedRun, VisualizationProps, VisualizationViewProps, VisualRun } from "@/interfaces/visualization.interface";
import { getErrorMessage } from "@/utils/api.util";
import { clearValues, fetchRun, loadValues, saveValues } from "@/utils/visualization.util";

const Visualization = (props: VisualizationProps) => {
  const { algorithm } = props;
  const { family, id } = algorithm;
  const { name: familyName, size } = VISUAL_FAMILIES[family];

  // A new number for every run restarts the player and refills the editor.
  const [current, setCurrent] = React.useState<NumberedRun | null>(null);
  const [isBusy, setIsBusy] = React.useState(true);
  const [error, setError] = React.useState("");

  const showRun = React.useCallback((run: VisualRun) => {
    setCurrent((previous) => ({ run, number: (previous?.number ?? 0) + 1 }));
    setError("");
  }, []);

  const start = async (input?: unknown) => {
    setIsBusy(true);

    try {
      const run = await fetchRun(family, id, input);

      if (input === undefined) clearValues(family);
      else saveValues(family, run.input);
      showRun(run);
    } catch (error) {
      setError(getErrorMessage(error, "Unable to run this algorithm."));
    } finally {
      setIsBusy(false);
    }
  };

  React.useEffect(() => {
    let ignore = false;

    const loadFirstRun = async () => {
      const saved = loadValues(family);

      try {
        // Values saved by an older version may not be valid anymore.
        const run = await fetchRun(family, id, saved).catch((error) => {
          if (saved === undefined) throw error;
          return fetchRun(family, id);
        });

        if (!ignore) showRun(run);
      } catch (error) {
        if (!ignore) setError(getErrorMessage(error, "Unable to run this algorithm."));
      } finally {
        if (!ignore) setIsBusy(false);
      }
    };

    loadFirstRun();

    return () => {
      ignore = true;
    };
  }, [family, id, showRun]);

  const complexity = [
    { label: "Average", value: algorithm.average },
    { label: "Worst case", value: algorithm.worst },
    { label: "Memory", value: algorithm.memory },
  ];

  return (
    <GameShell showTabs>
      <div className="flex h-auto w-full flex-col items-start gap-6 p-4">
        <div className="flex w-full flex-col gap-2">
          <Link href="/indexia/visualization" className="w-fit font-body text-xs text-text/50 transition-colors hover:text-text">
            ← All algorithms
          </Link>
          <p className="font-mono text-xs text-secondary">{familyName}</p>
          <h1 className="font-header text-2xl font-bold text-text t:text-3xl">{algorithm.name}</h1>
          <p className="font-body text-sm text-text/50">{algorithm.description}</p>
        </div>

        <div className="grid w-full grid-cols-1 items-start gap-4 t:grid-cols-3">
          <div className="w-full rounded-xl border border-text/10 bg-surface p-4 t:col-span-2">
            {current ? (
              <StepPlayer key={current.number} run={current.run} algorithm={id} />
            ) : error ? (
              <div className="flex flex-col items-center gap-4 p-8">
                <p role="alert" className="font-body text-sm text-text/70">{error}</p>
                <button type="button" onClick={() => start()} disabled={isBusy} className="rounded-lg bg-primary p-2.5 font-body text-xs font-bold text-background disabled:opacity-50">
                  <BusyLabel isBusy={isBusy} label="Try again" busyLabel="Running" />
                </button>
              </div>
            ) : (
              <div className="h-96 w-full animate-pulse rounded-lg bg-background" />
            )}
          </div>

          <div className="flex w-full flex-col gap-4">
            <div className="flex w-full flex-col gap-3 rounded-xl border border-text/10 bg-surface p-4">
              <p className="font-header text-sm font-bold text-text">
                Big O{algorithm.per && <span className="font-normal text-text/50"> per {algorithm.per}</span>}
              </p>
              <dl className="flex flex-col gap-2 text-xs">
                {complexity.map((row) => (
                  <div key={row.label} className="flex flex-row items-center justify-between gap-2">
                    <dt className="font-body text-text/50">{row.label}</dt>
                    <dd className="font-mono text-accent">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="font-body text-xs text-text/40">
                {size} {algorithm.note}
              </p>
            </div>

            {current && (
              <div className="flex w-full flex-col gap-3 rounded-xl border border-text/10 bg-surface p-4">
                <p className="font-header text-sm font-bold text-text">Your values</p>
                <ValuesEditor
                  key={current.number}
                  values={current.run}
                  algorithm={id}
                  isBusy={isBusy}
                  onSubmit={start}
                  onReset={() => start()}
                />
                {error && <p role="alert" className="fade-in font-body text-xs text-danger">{error}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </GameShell>
  );
};

const VisualizationView = (props: VisualizationViewProps) => {
  const algorithm = findAlgorithm(props.slug);

  return algorithm ? <Visualization algorithm={algorithm} /> : null;
};

export default VisualizationView;
