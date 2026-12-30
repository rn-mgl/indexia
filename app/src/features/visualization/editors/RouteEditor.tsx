"use client";

import Input from "@/components/form/Input";
import React from "react";
import { ROUTE_MAP_HEIGHT, ROUTE_MAP_WIDTH } from "@/configs/route.config";
import EditorForm from "@/features/visualization/editors/EditorForm";
import type { EditorProps, RouteValues } from "@/interfaces/visualization.interface";
import { formatCities, parseCities } from "@/utils/cities.util";

// The text is the single source: the map draws it and clicks rewrite it.
const RouteEditor = (props: EditorProps<RouteValues>) => {
  const [text, setText] = React.useState(formatCities(props.input.cities));
  const cities = parseCities(text);

  const handleMapClick = (event: React.MouseEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const city = {
      x: Math.round(((event.clientX - box.left) / box.width) * ROUTE_MAP_WIDTH),
      y: Math.round(((event.clientY - box.top) / box.height) * ROUTE_MAP_HEIGHT),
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
      <svg viewBox={`0 0 ${ROUTE_MAP_WIDTH} ${ROUTE_MAP_HEIGHT}`} onClick={handleMapClick} className="aspect-2/1 w-full cursor-crosshair rounded-md bg-background" role="img" aria-label="Map for placing cities">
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
