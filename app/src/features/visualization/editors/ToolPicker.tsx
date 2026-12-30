interface ToolPickerProps<Id extends string> {
  label: string;
  tools: readonly { id: Id; label: string }[];
  selected: Id;
  onSelect: (id: Id) => void;
}

const ToolPicker = <Id extends string>(props: ToolPickerProps<Id>) => (
  <div role="group" aria-label={props.label} className="flex w-full flex-row gap-2">
    {props.tools.map((tool) => (
      <button
        type="button"
        key={tool.id}
        aria-pressed={tool.id === props.selected}
        onClick={() => props.onSelect(tool.id)}
        className={`w-full rounded-md border p-2 font-body text-xs font-bold transition-colors ${tool.id === props.selected ? "border-secondary bg-secondary text-background" : "border-text/20 bg-background text-text"}`}
      >
        {tool.label}
      </button>
    ))}
  </div>
);

export default ToolPicker;
