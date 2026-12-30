"use client";

import ReplayBoard from "@/components/score/ReplayBoard";
import { ROUTE_MAP_HEIGHT, ROUTE_MAP_WIDTH } from "@/configs/route.config";
import { useFramePlayback } from "@/hooks/playback.hook";
import type { RouteAnimationProps } from "@/interfaces/route.interface";

const RouteAnimation = (props: RouteAnimationProps) => {
  const { cities, showStats = true, className } = props;
  const { frame, isLastFrame } = useFramePlayback(props);

  const roads = frame.edges.map(([from, to]) => `M${cities[from].x} ${cities[from].y}L${cities[to].x} ${cities[to].y}`).join("");

  // Every trip starts and ends in the first city.
  const stops = cities.map(({ x, y }, index) => (
    <circle key={index} cx={x} cy={y} r={index === 0 ? 2 : 1.2} className={index === 0 ? "fill-accent" : "fill-text"} />
  ));

  const stats = [
    { label: "Distance", value: `${frame.distance.toFixed(1)} km` },
    { label: "Trip", value: isLastFrame ? "Planned" : "Planning" },
  ];

  return (
    <ReplayBoard width={ROUTE_MAP_WIDTH} height={ROUTE_MAP_HEIGHT} label="Road trip through every city" stats={showStats ? stats : []} className={className}>
      <path
        d={roads}
        fill="none"
        strokeWidth={0.9}
        strokeLinecap="round"
        className={isLastFrame ? "stroke-primary" : "stroke-secondary"}
      />
      {stops}
    </ReplayBoard>
  );
};

export default RouteAnimation;
