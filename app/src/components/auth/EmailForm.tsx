"use client";

import Input from "@/components/form/Input";
import SubmitButton from "@/components/form/SubmitButton";
import { useForm } from "@/hooks/form.hook";
import React from "react";
import type { EmailFormProps } from "@/interfaces/auth.interface";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

// Asks for an email address and has the server send something to it.
const EmailForm = (props: EmailFormProps) => {
  const { values, handleChange } = useForm({ email: "" });

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await requestApi(props.path, "POST", values);

      notify.success({
        title: "Email sent",
        message: props.successMessage,
      });
    } catch (error) {
      console.log(error);
      notify.error({
        title: "Couldn't send email",
        message: getErrorMessage(error, "We couldn't send the email. Please try again."),
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-start justify-center gap-4 w-full"
    >
      <Input
        label="Email"
        id="email"
        name="email"
        placeholder="Email"
        type="email"
        value={values.email}
        required={true}
        onChange={handleChange}
      />

      <SubmitButton label={props.buttonLabel} />
    </form>
  );
};

export default EmailForm;
