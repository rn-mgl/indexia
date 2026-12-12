import type {
  BaseRound,
  GetRoundApiResponse,
} from "@/src/interfaces/round.interface";

// Keep the countdown readable even if the backend sends negative values.
export const formatRoundTime = (minutes: number, seconds: number) => {
  const safeMinutes = Math.max(0, minutes);
  const safeSeconds = Math.max(0, seconds);

  return `${String(safeMinutes).padStart(2, "0")} : ${String(safeSeconds).padStart(2, "0")}`;
};

export const fetchCurrentRound = async (): Promise<BaseRound> => {
  const response = await fetch(`/api/round`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const resolve: GetRoundApiResponse = await response.json();

  if (!resolve.success) {
    throw new Error(resolve.data.error);
  }

  return resolve.data.round;
};
