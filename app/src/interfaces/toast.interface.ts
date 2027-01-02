export interface ToastOptions {
  title: string;
  message: string;
}

export interface ToastCardProps extends ToastOptions {
  type: "success" | "info" | "error";
  durationMs: number;
}
