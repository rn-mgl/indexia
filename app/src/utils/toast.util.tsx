"use client";

import { toast } from "sonner";
import ToastCard from "@/components/global/ToastCard";
import { TOAST_DURATION_MS } from "@/configs/toast.config";
import type { ToastCardProps, ToastOptions } from "@/interfaces/toast.interface";

const renderToast = (type: ToastCardProps["type"], options: ToastOptions) => {
  toast.custom(() => <ToastCard type={type} durationMs={TOAST_DURATION_MS} {...options} />, {
    duration: TOAST_DURATION_MS,
  });
};

export const notify = {
  success: (options: ToastOptions) => renderToast("success", options),
  info: (options: ToastOptions) => renderToast("info", options),
  error: (options: ToastOptions) => renderToast("error", options),
};
