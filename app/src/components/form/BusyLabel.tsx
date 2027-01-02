import WaveLoader from "@/components/global/WaveLoader";
import type { BusyLabelProps } from "@/interfaces/form.interface";

const BusyLabel = (props: BusyLabelProps) => {
  if (!props.isBusy) return props.label;

  return (
    <span className="inline-flex items-center justify-center gap-2">
      <WaveLoader size="sm" />
      {props.busyLabel}
    </span>
  );
};

export default BusyLabel;
