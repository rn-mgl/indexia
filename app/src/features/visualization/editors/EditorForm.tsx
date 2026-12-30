import React from "react";

interface EditorFormProps {
  hint: string;
  isBusy: boolean;
  onSubmit: () => void;
  onReset: () => void;
}

const EditorForm = (props: React.PropsWithChildren<EditorFormProps>) => {
  const handleSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();
    props.onSubmit();
  };

  return (
    // The server explains what is wrong with a value, so the browser doesn't have to.
    <form onSubmit={handleSubmit} noValidate className="flex w-full flex-col gap-3">
      <p className="font-body text-xs text-text/50">{props.hint}</p>
      {props.children}
      <div className="flex w-full flex-row gap-2">
        <button type="submit" disabled={props.isBusy} className="w-full rounded-lg bg-primary p-2 font-body text-xs font-bold text-background transition-colors enabled:hover:bg-primary/90 disabled:opacity-50">
          Visualize
        </button>
        <button type="button" onClick={props.onReset} disabled={props.isBusy} className="w-full rounded-lg border border-text/20 bg-background p-2 font-body text-xs font-bold text-text transition-colors enabled:hover:border-text/50 disabled:opacity-50">
          Use default
        </button>
      </div>
    </form>
  );
};

export default EditorForm;
