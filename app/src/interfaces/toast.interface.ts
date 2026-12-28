export interface ToastOptions {
  title: string;
  message: string;
}

export interface ToastCardProps extends ToastOptions {
  type: "success" | "error";
  durationMs: number;
}
