import BusyLabel from "@/components/form/BusyLabel";
import type { FormActionsProps } from "@/interfaces/form.interface";

const FormActions = (props: FormActionsProps) => (
  <div className="flex w-full flex-row gap-2 t:justify-end">
    <button
      type="button"
      onClick={props.onCancel}
      disabled={props.isSaving}
      className="w-full rounded-lg border border-text/20 px-4 py-2 font-body text-sm text-text transition-colors enabled:hover:border-text/50 disabled:opacity-50 t:w-auto"
    >
      Cancel
    </button>

    <button
      type="submit"
      disabled={props.isSaving || props.isDisabled}
      className={`w-full rounded-lg bg-primary px-4 py-2 font-body text-sm font-bold text-background transition-opacity t:w-auto ${props.isSaving ? "opacity-80" : "disabled:opacity-50"}`}
    >
      <BusyLabel isBusy={props.isSaving} label={props.label} busyLabel="Saving" />
    </button>
  </div>
);

export default FormActions;
