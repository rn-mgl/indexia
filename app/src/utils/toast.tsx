"use client";

import React from "react";
import { toast } from "sonner";

type ToastType = "success" | "error" | "info" | "warning";

type ToastOptions = {
  title: string;
  message: string;
  duration?: number;
};

const TOAST_STYLES: Record<
  ToastType,
  { emoji: string; line: string; border: string; title: string }
> = {
  success: {
    emoji: "✅",
    line: "bg-primary",
    border: "border-primary/30",
    title: "text-primary",
  },
  error: {
    emoji: "⚠️",
    line: "bg-[#FF6B6B]",
    border: "border-[#FF6B6B]/30",
    title: "text-[#FF6B6B]",
  },
  info: {
    emoji: "💡",
    line: "bg-secondary",
    border: "border-secondary/30",
    title: "text-secondary",
  },
  warning: {
    emoji: "🔥",
    line: "bg-accent",
    border: "border-accent/30",
    title: "text-accent",
  },
};

const DEFAULT_DURATION = 4000;

const ToastCard = (props: {
  type: ToastType;
  title: string;
  message: string;
  duration: number;
}) => {
  const style = TOAST_STYLES[props.type];
  const [progress, setProgress] = React.useState(100);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    const endAt = Date.now() + props.duration;

    const tick = () => {
      const remaining = endAt - Date.now();
      const next = Math.max(0, (remaining / props.duration) * 100);
      setProgress(next);

      if (remaining > 0) {
        timerRef.current = window.setTimeout(tick, 50);
      }
    };

    timerRef.current = window.setTimeout(tick, 50);

    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [props.duration]);

  return (
    <div
      className={`fade-in w-85 max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border ${style.border} bg-surface shadow-lg`}
    >
      <div className="flex items-start gap-3 p-3">
        <span className="mt-0.5 text-sm leading-none" aria-hidden="true">
          {style.emoji}
        </span>
        <div className="flex min-w-0 flex-col gap-1">
          <p className={`font-header text-sm font-semibold leading-tight ${style.title}`}>
            {props.title}
          </p>
          <p className="font-mono text-xs leading-relaxed text-text/70">
            {props.message}
          </p>
        </div>
      </div>
      <div className="h-0.5 w-full bg-text/10" aria-hidden="true">
        <div className={`h-full ${style.line}`} style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
};

const renderToast = (type: ToastType, options: ToastOptions) => {
  const duration = options.duration ?? DEFAULT_DURATION;

  toast.custom(
    () => <ToastCard type={type} title={options.title} message={options.message} duration={duration} />,
    { duration },
  );
};

export const notify = {
  success: (options: ToastOptions) => renderToast("success", options),
  error: (options: ToastOptions) => renderToast("error", options),
  info: (options: ToastOptions) => renderToast("info", options),
  warning: (options: ToastOptions) => renderToast("warning", options),
};
