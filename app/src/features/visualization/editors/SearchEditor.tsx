"use client";

import React from "react";
import Input from "@/components/form/Input";
import EditorForm from "@/features/visualization/editors/EditorForm";
import type { EditorProps, SearchValues } from "@/interfaces/visualization.interface";
import { parseNumbers } from "@/utils/visualization.util";

const SearchEditor = (props: EditorProps<SearchValues>) => {
  const { input } = props;
  const [values, setValues] = React.useState(input.values.join(", "));
  const [target, setTarget] = React.useState(`${input.target}`);
  const [weights, setWeights] = React.useState(input.weights.join(", "));

  const handleSubmit = () =>
    props.onSubmit({
      values: parseNumbers(values),
      target: target.trim() === "" ? null : Number(target),
      weights: parseNumbers(weights),
    });

  return (
    <EditorForm
      hint="3 to 15 different numbers. They fill the tree row by row, from left to right."
      isBusy={props.isBusy}
      onSubmit={handleSubmit}
      onReset={props.onReset}
    >
      <Input label="Values in the tree" id="values" name="values" placeholder="50, 30, 70" type="text" value={values} required onChange={(event) => setValues(event.target.value)} />
      <Input label="Value to look for" id="target" name="target" placeholder="70" type="text" value={target} required onChange={(event) => setTarget(event.target.value)} />
      {props.algorithm === "dijkstra" && (
        <Input label="Road costs, one for each value after the first" id="weights" name="weights" placeholder="4, 6" type="text" value={weights} required={false} onChange={(event) => setWeights(event.target.value)} />
      )}
    </EditorForm>
  );
};

export default SearchEditor;
