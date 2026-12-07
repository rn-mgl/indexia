"use client";

import React from "react";
import { RoundContext } from "./RoundContext";
import { BaseRound, GetRoundApiResponse } from "../interfaces/round.interface";

export const RoundProvider = ({ children }: { children: React.ReactNode }) => {
  const [round, setRound] = React.useState<BaseRound>({
    completed_at: "",
    created_at: "",
    game_type: "",
    id: "",
    input_data: {},
    results: null,
    status: "",
    winner: "",
  });

  const [minutes, setMinutes] = React.useState(0);
  const [seconds, setSeconds] = React.useState(0);

  const roundTime = React.useRef<number | null>(null);

  console.log(round.created_at);

  React.useEffect(() => {
    const getRound = async () => {
      try {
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

        const { round } = resolve.data;

        setRound(round);
      } catch (error) {
        console.log(error);
      }
    };

    if (minutes <= 0 && seconds <= 0) {
      getRound();
    }
  }, [minutes, seconds]);

  React.useEffect(() => {
    if (!roundTime || !round.created_at) return;

    const updateTime = () => {
      roundTime.current = new Date(round.created_at).getTime();

      // remaining before 5 mins is reached
      const remaining = roundTime.current + 300000 - Date.now();

      // mins since creation of round to "now"
      const minutes = Math.floor(remaining / 60000);

      // seconds since creation of round to "now" relative to mins
      const seconds = Math.floor((remaining % 60000) / 1000);

      setMinutes(minutes);
      setSeconds(seconds);
    };

    updateTime();

    const interval = setInterval(updateTime, 250);

    return () => clearInterval(interval);
  }, [round.created_at]);

  return (
    <RoundContext.Provider value={{ ...round, minutes, seconds }}>
      {children}
    </RoundContext.Provider>
  );
};

export const useRound = () => {
  const context = React.useContext(RoundContext);

  if (!context) {
    throw new Error(`Unable to use context.`);
  }

  return context;
};
