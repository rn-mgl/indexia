"use client";

import React from "react";
import type { FormProps } from "@/interfaces/form.interface";

// Everything inside is locked while it is sending.
const Form = (props: React.PropsWithChildren<FormProps>) => {
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    props.onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} noValidate={props.noValidate} aria-busy={props.isBusy} className="w-full">
      <fieldset disabled={props.isBusy} className={`min-w-0 ${props.className}`}>
        {props.children}
      </fieldset>
    </form>
  );
};

export default Form;
