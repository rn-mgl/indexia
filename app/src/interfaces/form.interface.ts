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
}

export interface FormActionsProps {
  label: string;
  isSaving: boolean;
  isDisabled?: boolean;
  onCancel: () => void;
}
