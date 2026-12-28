import type { ToastCardProps } from "@/interfaces/toast.interface";

const TOAST_STYLES = {
  success: { emoji: "✅", line: "bg-primary", border: "border-primary/30", title: "text-primary" },
  error: { emoji: "⚠️", line: "bg-danger", border: "border-danger/30", title: "text-danger" },
};

const ToastCard = (props: ToastCardProps) => {
  const style = TOAST_STYLES[props.type];

  return (
    <div
      className={`fade-in w-85 max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border ${style.border} bg-surface shadow-lg`}
    >
      <div className="flex items-start gap-3 p-3">
        <span className="mt-0.5 text-sm leading-none" aria-hidden="true">
          {style.emoji}
        </span>
        <div className="flex min-w-0 flex-col gap-1">
          <p className={`font-header text-sm font-semibold leading-tight ${style.title}`}>{props.title}</p>
          <p className="font-mono text-xs leading-relaxed text-text/70">{props.message}</p>
        </div>
      </div>
      <div className="h-0.5 w-full bg-text/10" aria-hidden="true">
        <div className={`h-full ${style.line}`} style={{ animation: `toast-timer ${props.durationMs}ms linear forwards` }} />
      </div>
    </div>
  );
};

export default ToastCard;
