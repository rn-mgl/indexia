import WaveLoader from "@/components/global/WaveLoader";
import type { ShowdownErrorProps, ShowdownJudgingProps } from "@/interfaces/showdown.interface";

export const ShowdownLoading = () => (
  <div className="fade-in flex flex-col items-start justify-start gap-8 p-4 w-full h-auto">
    <div className="flex flex-col gap-4 w-full animate-pulse">
      <div className="h-9 w-3/4 max-w-md rounded-lg bg-surface" />
      <div className="h-4 w-full max-w-xl rounded bg-surface" />
      <div className="h-5 w-48 rounded bg-surface" />
    </div>
    <div className="grid grid-cols-1 gap-4 w-full t:grid-cols-3 animate-pulse">
      <div className="col-span-2 h-72 rounded-xl bg-surface" />
      <div className="col-span-1 h-72 rounded-xl bg-surface" />
    </div>
  </div>
);

export const ShowdownJudging = (props: ShowdownJudgingProps) => (
  <div className="fade-in flex flex-col items-start justify-start gap-8 p-4 w-full h-auto">
    <div className="w-full rounded-xl border border-text/10 bg-surface flex flex-col items-center justify-center gap-3 p-8">
      <span className="text-primary">
        <WaveLoader size="lg" />
      </span>
      <p className="font-header text-text text-lg font-bold">Judging the competition</p>
      <p className="font-body text-sm text-text/50 text-center">{props.message}</p>
    </div>
  </div>
);

export const ShowdownError = (props: ShowdownErrorProps) => (
  <div className="fade-in flex flex-col items-center justify-center gap-4 p-8 w-full">
    <p className="font-header text-text text-lg font-bold">The judge could not finish.</p>
    <p className="font-body text-sm text-text/50 text-center">{props.message}</p>
    <button type="button" onClick={props.onRetry} className="p-2.5 rounded-lg bg-primary text-background font-body text-xs font-bold transition-colors hover:bg-primary/90">Retry judging</button>
  </div>
);
