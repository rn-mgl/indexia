"use client";

import Input from "@/components/form/Input";
import SubmitButton from "@/components/form/SubmitButton";
import { useForm } from "@/hooks/form.hook";
import React from "react";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

const ResendForm = () => {
  const { values, handleChange } = useForm({ email: "" });

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await requestApi("/api/auth/sending", "POST", values);

      notify.success({
        title: "Email sent",
        message: "Check your inbox for the verification link.",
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

      <SubmitButton label="Send" />
    </form>
  );
};

export default ResendForm;
