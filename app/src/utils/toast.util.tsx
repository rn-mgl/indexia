"use client";

import { toast } from "sonner";
import ToastCard from "@/components/global/ToastCard";
import type { ToastCardProps, ToastOptions } from "@/interfaces/toast.interface";

const TOAST_DURATION_MS = 4000;

const renderToast = (type: ToastCardProps["type"], options: ToastOptions) => {
  toast.custom(() => <ToastCard type={type} durationMs={TOAST_DURATION_MS} {...options} />, {
    duration: TOAST_DURATION_MS,
  });
};

export const notify = {
  success: (options: ToastOptions) => renderToast("success", options),
  error: (options: ToastOptions) => renderToast("error", options),
};
