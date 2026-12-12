import React from "react";
import { GameProvider } from "@/contexts/GameProvider";

const RootLayout = (props: React.PropsWithChildren) => {
  return <GameProvider>{props.children}</GameProvider>;
};

export default RootLayout;
