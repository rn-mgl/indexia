"use client";

import type { InputProps } from "@/interfaces/form.interface";

const Input = (props: InputProps) => {
  return (
    <div className="w-full flex flex-col gap-1 font-body">
      <label htmlFor={props.id} className="text-xs text-text/50">
        {props.label}
      </label>

      <input
        id={props.id}
        name={props.name}
        placeholder={props.placeholder}
        type={props.type}
        value={props.value}
        required={props.required}
        disabled={props.disabled}
        autoFocus={props.autoFocus}
        maxLength={props.maxLength}
        autoComplete={props.autoComplete}
        onChange={props.onChange}
        className="w-full p-2 bg-surface border-text/10 border outline-none transition-colors focus-visible:border-primary disabled:opacity-50 rounded-lg text-sm placeholder:text-text/20 text-text"
      />
    </div>
  );
};

export default Input;
