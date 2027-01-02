import type { EditorFormProps } from "@/interfaces/visualization.interface";
import React from "react";
import BusyLabel from "@/components/form/BusyLabel";
import Form from "@/components/form/Form";

const EditorForm = (props: React.PropsWithChildren<EditorFormProps>) => (
  // The server explains what is wrong with a value, so the browser doesn't have to.
  <Form isBusy={props.isBusy} onSubmit={props.onSubmit} noValidate className="flex w-full flex-col gap-3">
    <p className="font-body text-xs text-text/50">{props.hint}</p>
    {props.children}
    <div className="flex w-full flex-row gap-2">
      <button type="submit" className={`w-full rounded-lg bg-primary p-2 font-body text-xs font-bold text-background transition enabled:hover:bg-primary/90 ${props.isBusy ? "opacity-80" : ""}`}>
        <BusyLabel isBusy={props.isBusy} label="Visualize" busyLabel="Running" />
      </button>
      <button type="button" onClick={props.onReset} className="w-full rounded-lg border border-text/20 bg-background p-2 font-body text-xs font-bold text-text transition-colors enabled:hover:border-text/50 disabled:opacity-50">
        Use default
      </button>
    </div>
  </Form>
);

export default EditorForm;
