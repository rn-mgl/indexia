"use client";

import React from "react";
import CellGrid from "@/components/visualization/CellGrid";
import EditorForm from "@/features/visualization/editors/EditorForm";
import type { EditorProps, SnakeValues } from "@/interfaces/visualization.interface";

const SnakeEditor = (props: EditorProps<SnakeValues>) => {
  const { cols, rows, body } = props.input;
  const [foods, setFoods] = React.useState(props.input.foods);

  const handleSelect = (index: number) =>
    setFoods(foods.includes(index) ? foods.filter((food) => food !== index) : [...foods, index]);

  const getCell = (index: number) => {
    if (body.includes(index)) return { label: "snake", className: "bg-primary", isDisabled: true };

    const order = foods.indexOf(index) + 1;
    return order > 0
      ? { label: `food ${order}`, className: "bg-accent text-background", content: order }
      : { label: "empty", className: "bg-background" };
  };

  return (
    <EditorForm
      hint="Click cells to place 1 to 20 pieces of food. The snake gets them in the numbered order."
      isBusy={props.isBusy}
      onSubmit={() => props.onSubmit({ foods })}
      onReset={props.onReset}
    >
      <CellGrid cols={cols} rows={rows} onSelect={handleSelect} getCell={getCell} />
      <button type="button" onClick={() => setFoods([])} className="w-fit font-body text-xs text-text/50 underline">
        Remove all food
      </button>
    </EditorForm>
  );
};

export default SnakeEditor;
