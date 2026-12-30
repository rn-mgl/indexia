import React from "react";
import Header from "@/features/indexia/Header";
import HubTabs from "@/features/indexia/HubTabs";
import type { GameShellProps } from "@/interfaces/game.interface";

const GameShell = (props: React.PropsWithChildren<GameShellProps>) => (
  <div className="w-full h-full flex flex-col items-center justify-start">
    <div className="w-full h-full max-w-(--breakpoint-l-s) flex flex-col items-center justify-start relative">
      <div className="aspect-square w-full max-w-96 bg-surface rounded-full absolute blur-3xl -z-10"></div>

      <Header />

      {props.showTabs && <HubTabs />}

      {props.children}
    </div>

    <div className="aspect-square w-full max-w-72 bg-primary/5 rounded-full bottom-0 right-0 absolute blur-3xl -z-10"></div>
  </div>
);

export default GameShell;
