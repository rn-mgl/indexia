import type { ChangeEventHandler, HTMLInputTypeAttribute } from "react";

export interface InputProps {
  label: string;
  id: string;
  name: string;
  placeholder: string;
  type: HTMLInputTypeAttribute;
  value: string;
  required: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  maxLength?: number;
  autoComplete?: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

export interface SubmitButtonProps {
  label: string;
  busyLabel: string;
  isBusy: boolean;
  isDisabled?: boolean;
}

export interface FormActionsProps {
  label: string;
  isSaving: boolean;
  isDisabled?: boolean;
  onCancel: () => void;
}

export interface FormProps {
  isBusy: boolean;
  className: string;
  noValidate?: boolean;
  onSubmit: () => void;
}

export interface BusyLabelProps {
  isBusy: boolean;
  label: string;
  busyLabel: string;
}
