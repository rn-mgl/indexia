"use client";

import React from "react";
import Input from "@/components/form/Input";
import EditorForm from "@/features/visualization/editors/EditorForm";
import type { RouteCity } from "@/interfaces/route.interface";
import type { EditorProps, RouteValues } from "@/interfaces/visualization.interface";

const MAP_WIDTH = 100;
const MAP_HEIGHT = 50;

const formatCities = (cities: readonly RouteCity[]) => cities.map(({ x, y }) => `${x} ${y}`).join(", ");

const parseCities = (text: string): RouteCity[] =>
  text
    .split(/[,;]+/)
    .filter((pair) => pair.trim() !== "")
    .map((pair) => {
      const [x, y] = pair.trim().split(/\s+/).map(Number);
      return { x, y };
    });

// The text is the single source: the map draws it and clicks rewrite it.
const RouteEditor = (props: EditorProps<RouteValues>) => {
  const [text, setText] = React.useState(formatCities(props.input.cities));
  const cities = parseCities(text);

  const handleMapClick = (event: React.MouseEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const city = {
      x: Math.round(((event.clientX - box.left) / box.width) * MAP_WIDTH),
      y: Math.round(((event.clientY - box.top) / box.height) * MAP_HEIGHT),
    };

    setText(formatCities([...cities, city]));
  };

  const handleRemove = (event: React.MouseEvent, removed: number) => {
    event.stopPropagation();
    setText(formatCities(cities.filter((_, index) => index !== removed)));
  };

  return (
    <EditorForm
      hint="Click the map to add a city, or click a city to remove it. 4 to 12 cities, and the first one is home."
      isBusy={props.isBusy}
      onSubmit={() => props.onSubmit({ cities })}
      onReset={props.onReset}
    >
      <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} onClick={handleMapClick} className="aspect-2/1 w-full cursor-crosshair rounded-md bg-background" role="img" aria-label="Map for placing cities">
        {cities.map(({ x, y }, index) =>
          Number.isFinite(x) && Number.isFinite(y) ? (
            <g key={index} onClick={(event) => handleRemove(event, index)} className="cursor-pointer">
              <circle cx={x} cy={y} r={3.4} className={index === 0 ? "fill-accent" : "fill-text"} />
              <text x={x} y={y} fontSize={4} textAnchor="middle" dominantBaseline="central" className="fill-background font-mono font-bold">
                {String.fromCharCode(65 + index)}
              </text>
            </g>
          ) : null,
        )}
      </svg>
      <Input label="Or type them as across and down" id="cities" name="cities" placeholder="12 28, 66 14" type="text" value={text} required onChange={(event) => setText(event.target.value)} />
    </EditorForm>
  );
};

export default RouteEditor;
