import React from "react";
import { RoundProvider } from "../src/contexts/RoundProvider";
import { BetProvider } from "../src/contexts/BetProvider";

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <RoundProvider>
      <BetProvider>{children}</BetProvider>
    </RoundProvider>
  );
};

export default RootLayout;
