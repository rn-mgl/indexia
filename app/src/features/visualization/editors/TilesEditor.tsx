"use client";

import { TILES_BOARD_SIZE } from "@/configs/tiles.config";
import React from "react";
import EditorForm from "@/features/visualization/editors/EditorForm";
import type { EditorProps, TilesValues } from "@/interfaces/visualization.interface";

const TilesEditor = (props: EditorProps<TilesValues>) => {
  const [cells, setCells] = React.useState(props.input.board.map((value) => (value === 0 ? "" : `${value}`)));

  const handleChange = (index: number, text: string) =>
    setCells(cells.map((cell, position) => (position === index ? text : cell)));

  return (
    <EditorForm
      hint="Type a tile into each cell: 2, 4, 8 and so on, up to 2048. Leave a cell empty for no tile."
      isBusy={props.isBusy}
      onSubmit={() => props.onSubmit({ board: cells.map(Number) })}
      onReset={props.onReset}
    >
      <div className="grid w-full grid-cols-4 gap-1">
        {cells.map((cell, index) => (
          <input
            key={index}
            inputMode="numeric"
            maxLength={4}
            value={cell}
            onChange={(event) => handleChange(index, event.target.value)}
            aria-label={`Column ${(index % TILES_BOARD_SIZE) + 1}, row ${Math.floor(index / TILES_BOARD_SIZE) + 1}`}
            className="aspect-square w-full rounded-md border border-text/10 bg-background text-center font-mono text-sm text-text outline-none focus:border-secondary"
          />
        ))}
      </div>
    </EditorForm>
  );
};

export default TilesEditor;
