"use client";

import React from "react";
import CellGrid from "@/components/visualization/CellGrid";
import EditorForm from "@/features/visualization/editors/EditorForm";
import ToolPicker from "@/features/visualization/editors/ToolPicker";
import type { EditorProps, MazeValues } from "@/interfaces/visualization.interface";

const TOOLS = [
  { id: "wall", label: "Walls" },
  { id: "start", label: "Start" },
  { id: "goal", label: "Goal" },
] as const;

const MazeEditor = (props: EditorProps<MazeValues>) => {
  const { cols, rows } = props.input;
  const [walls, setWalls] = React.useState<ReadonlySet<number>>(new Set(props.input.walls));
  const [start, setStart] = React.useState(props.input.start_index);
  const [goal, setGoal] = React.useState(props.input.goal_index);
  const [tool, setTool] = React.useState<(typeof TOOLS)[number]["id"]>("wall");

  const setWall = (index: number, isWall: boolean) => {
    const next = new Set(walls);
    if (isWall) next.add(index);
    else next.delete(index);
    setWalls(next);
  };

  const handleSelect = (index: number) => {
    if (index === start || index === goal) return;

    switch (tool) {
      case "wall":
        return setWall(index, !walls.has(index));
      case "start":
        setWall(index, false);
        return setStart(index);
      case "goal":
        setWall(index, false);
        return setGoal(index);
    }
  };

  const getCell = (index: number) => {
    if (index === start) return { label: "start", className: "bg-text" };
    if (index === goal) return { label: "goal", className: "bg-accent" };
    return walls.has(index) ? { label: "wall", className: "bg-muted" } : { label: "open", className: "bg-background" };
  };

  const handleSubmit = () =>
    props.onSubmit({
      cols,
      rows,
      walls: [...walls].sort((a, b) => a - b),
      start_index: start,
      goal_index: goal,
    });

  return (
    <EditorForm
      hint="Click cells to add or remove walls, or to move the start and the goal."
      isBusy={props.isBusy}
      onSubmit={handleSubmit}
      onReset={props.onReset}
    >
      <ToolPicker label="What to place" tools={TOOLS} selected={tool} onSelect={setTool} />
      <CellGrid cols={cols} rows={rows} onSelect={handleSelect} getCell={getCell} />
    </EditorForm>
  );
};

export default MazeEditor;
