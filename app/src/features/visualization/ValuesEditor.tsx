"use client";

import FleetEditor from "@/features/visualization/editors/FleetEditor";
import MazeEditor from "@/features/visualization/editors/MazeEditor";
import RouteEditor from "@/features/visualization/editors/RouteEditor";
import SearchEditor from "@/features/visualization/editors/SearchEditor";
import SnakeEditor from "@/features/visualization/editors/SnakeEditor";
import SortingEditor from "@/features/visualization/editors/SortingEditor";
import TilesEditor from "@/features/visualization/editors/TilesEditor";
import type { EditorProps, VisualValues } from "@/interfaces/visualization.interface";

const ValuesEditor = (props: Omit<EditorProps<never>, "input"> & { values: VisualValues }) => {
  const { values, ...rest } = props;

  switch (values.family) {
    case "sorting":
      return <SortingEditor input={values.input} {...rest} />;
    case "search":
      return <SearchEditor input={values.input} {...rest} />;
    case "maze":
      return <MazeEditor input={values.input} {...rest} />;
    case "snake":
      return <SnakeEditor input={values.input} {...rest} />;
    case "fleet":
      return <FleetEditor input={values.input} {...rest} />;
    case "tiles":
      return <TilesEditor input={values.input} {...rest} />;
    case "route":
      return <RouteEditor input={values.input} {...rest} />;
  }
};

export default ValuesEditor;
