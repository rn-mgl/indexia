"use client";

import React from "react";
import Input from "@/components/form/Input";
import EditorForm from "@/features/visualization/editors/EditorForm";
import type { EditorProps, SortingValues } from "@/interfaces/visualization.interface";
import { parseNumbers } from "@/utils/visualization.util";

const SortingEditor = (props: EditorProps<SortingValues>) => {
  const [text, setText] = React.useState(props.input.values.join(", "));

  return (
    <EditorForm
      hint="2 to 24 whole numbers from 0 to 999, separated by commas or spaces."
      isBusy={props.isBusy}
      onSubmit={() => props.onSubmit({ values: parseNumbers(text) })}
      onReset={props.onReset}
    >
      <Input label="Numbers to sort" id="values" name="values" placeholder="34, 7, 48, 23" type="text" value={text} required onChange={(event) => setText(event.target.value)} />
    </EditorForm>
  );
};

export default SortingEditor;
