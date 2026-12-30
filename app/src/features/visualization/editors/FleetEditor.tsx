"use client";

import React from "react";
import CellGrid from "@/components/visualization/CellGrid";
import EditorForm from "@/features/visualization/editors/EditorForm";
import ToolPicker from "@/features/visualization/editors/ToolPicker";
import type { EditorProps, FleetValues } from "@/interfaces/visualization.interface";

const FleetEditor = (props: EditorProps<FleetValues>) => {
  const { cols, rows } = props.input;
  const [ships, setShips] = React.useState(props.input.ships);
  const [selected, setSelected] = React.useState("0");
  const shipIndex = Number(selected);

  const isVertical = (ship: readonly number[]) => ship[1] - ship[0] === cols;

  // Starts at the chosen cell, moved back when the ship would stick out.
  const placeShip = (cell: number, vertical: boolean) => {
    const size = ships[shipIndex].length;
    const col = Math.min(cell % cols, vertical ? cols - 1 : cols - size);
    const row = Math.min(Math.floor(cell / cols), vertical ? rows - size : rows - 1);
    const ship = Array.from({ length: size }, (_, step) => row * cols + col + step * (vertical ? cols : 1));

    setShips(ships.map((other, index) => (index === shipIndex ? ship : other)));
  };

  const getCell = (index: number) => {
    const owners = ships.flatMap((ship, position) => (ship.includes(index) ? [position] : []));

    if (owners.length > 1) return { label: "ships overlap", className: "bg-danger" };
    if (owners.length === 0) return { label: "water", className: "bg-secondary/10" };
    return {
      label: `ship of ${ships[owners[0]].length}`,
      className: owners[0] === shipIndex ? "bg-secondary" : "bg-muted",
    };
  };

  return (
    <EditorForm
      hint="Pick a ship, then click the cell where it should start. Ships can't overlap."
      isBusy={props.isBusy}
      onSubmit={() => props.onSubmit({ ships })}
      onReset={props.onReset}
    >
      <ToolPicker
        label="Ship to place"
        tools={ships.map((ship, index) => ({ id: `${index}`, label: `${ship.length} cells` }))}
        selected={selected}
        onSelect={setSelected}
      />
      <CellGrid cols={cols} rows={rows} onSelect={(cell) => placeShip(cell, isVertical(ships[shipIndex]))} getCell={getCell} />
      <button
        type="button"
        onClick={() => placeShip(ships[shipIndex][0], !isVertical(ships[shipIndex]))}
        className="w-fit font-body text-xs text-text/50 underline"
      >
        Turn the selected ship
      </button>
    </EditorForm>
  );
};

export default FleetEditor;
