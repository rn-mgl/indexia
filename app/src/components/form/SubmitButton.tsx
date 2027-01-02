import BusyLabel from "@/components/form/BusyLabel";
import type { SubmitButtonProps } from "@/interfaces/form.interface";

const SubmitButton = (props: SubmitButtonProps) => (
  <button
    type="submit"
    disabled={props.isBusy || props.isDisabled}
    className={`w-full p-2 rounded-lg bg-primary text-background font-body text-sm font-bold text-center transition-opacity ${props.isBusy ? "opacity-80" : "disabled:opacity-50"}`}
  >
    <BusyLabel isBusy={props.isBusy} label={props.label} busyLabel={props.busyLabel} />
  </button>
);

export default SubmitButton;
