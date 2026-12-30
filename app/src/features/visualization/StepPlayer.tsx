"use client";

import VisualBoard from "@/components/visualization/VisualBoard";
import { AUTO_PLAY_SPEEDS } from "@/configs/playback.config";
import { VISUAL_FAMILIES } from "@/configs/visualization.config";
import { useStepPlayer } from "@/hooks/step-player.hook";
import type { StepPlayerProps, VisualScene } from "@/interfaces/visualization.interface";

const StepPlayer = (props: StepPlayerProps) => {
  const { run, algorithm } = props;
  const player = useStepPlayer(run.steps.length);
  const { index, lastIndex } = player;

  const step = run.steps[index];
  const { legend } = VISUAL_FAMILIES[run.family];
  // The steps of a run always belong to its family, which TypeScript can't follow here.
  const scene = {
    family: run.family,
    input: run.input,
    frame: step.frame,
    previous: run.steps[index - 1]?.frame,
  } as VisualScene;

  const secondaryButton =
    "rounded-lg border border-text/20 bg-background px-4 py-2 font-body text-xs font-bold text-text transition-colors enabled:hover:border-text/50 disabled:opacity-40 disabled:cursor-default";

  return (
    <div className="fade-in flex w-full flex-col gap-4">
      {/* The board fills the box instead of stretching it, so the buttons never move. */}
      <div className="relative aspect-3/2 w-full rounded-lg bg-background t:aspect-2/1">
        <div className="absolute inset-3">
          <VisualBoard scene={scene} algorithm={algorithm} />
        </div>
      </div>

      {legend.length > 0 && (
        <ul className="flex w-full flex-row flex-wrap gap-x-4 gap-y-2 font-body text-xs text-text/50">
          {legend.map((item) => (
            <li key={item.label} className="flex flex-row items-center gap-2">
              <span aria-hidden="true" className={`h-3 w-3 rounded-xs ${item.colorClassName}`} />
              {item.label}
            </li>
          ))}
        </ul>
      )}

      <div className="flex w-full flex-col gap-3">
        <div className="flex w-full flex-row items-center gap-3">
          <input
            type="range"
            min={0}
            max={lastIndex}
            value={index}
            onChange={(event) => player.goTo(Number(event.target.value))}
            aria-label="Step"
            className="w-full accent-primary"
          />
          <p className="shrink-0 font-mono text-xs tabular-nums text-text/50">
            {index + 1} / {lastIndex + 1}
          </p>
        </div>

        <div className="flex w-full flex-row flex-wrap items-center gap-2">
          <button type="button" onClick={() => player.goTo(index - 1)} disabled={index === 0} className={secondaryButton}>
            Back
          </button>
          <button
            type="button"
            onClick={() => player.goTo(index + 1)}
            disabled={index === lastIndex}
            className="rounded-lg bg-primary px-6 py-2 font-body text-xs font-bold text-background transition-colors enabled:hover:bg-primary/90 disabled:opacity-40 disabled:cursor-default"
          >
            Next step
          </button>
          <button type="button" onClick={() => player.goTo(0)} disabled={index === 0} className={secondaryButton}>
            Restart
          </button>

          <div className="ml-auto flex flex-row items-center gap-2">
            <button type="button" onClick={player.togglePlay} className={secondaryButton}>
              {player.isPlaying ? "Pause" : "Auto play"}
            </button>
            <div role="group" aria-label="Auto play speed" className="flex flex-row rounded-lg border border-text/20">
              {AUTO_PLAY_SPEEDS.map((speed) => (
                <button
                  type="button"
                  key={speed}
                  aria-pressed={speed === player.speed}
                  onClick={() => player.setSpeed(speed)}
                  className={`rounded-lg px-2 py-2 font-mono text-xs transition-colors ${speed === player.speed ? "bg-secondary text-background" : "text-text/50"}`}
                >
                  {speed}×
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div aria-live={player.isPlaying ? "off" : "polite"} className="flex min-h-40 w-full flex-col gap-3 rounded-lg border border-secondary/40 bg-background p-4">
        <div key={index} className="fade-in flex flex-col gap-1">
          <p className="font-header text-base font-bold text-text">{step.title}</p>
          <p className="font-body text-sm text-text/70">{step.text}</p>
        </div>

        {step.options && (
          <div className="flex flex-col gap-2">
            <p className="font-body text-xs text-text/40">What it compared</p>
            <ul className="flex flex-row flex-wrap gap-2 font-mono text-xs">
              {step.options.map((option) => (
                <li
                  key={option.label}
                  className={`rounded-md border px-2 py-1 transition-colors ${option.picked ? "border-secondary bg-secondary/10 text-text" : "border-text/10 text-text/50"}`}
                >
                  <span>{option.label}:</span> <span className={option.picked ? "text-secondary" : ""}>{option.value}</span>
                  {option.picked && <span className="sr-only"> (picked)</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default StepPlayer;
