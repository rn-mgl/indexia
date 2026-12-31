"use client";

import Input from "@/components/form/Input";
import SubmitButton from "@/components/form/SubmitButton";
import { useForm } from "@/hooks/form.hook";
import { useRouter } from "next/navigation";
import React from "react";
import { AUTH_ACTIONS, AUTH_API_PATH, PASSWORD_MISMATCH_TOAST } from "@/configs/auth.config";
import type { TokenFormProps } from "@/interfaces/auth.interface";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

const ResetForm = (props: TokenFormProps) => {
  const { values, handleChange } = useForm({ password: "", confirmation: "" });

  const router = useRouter();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (values.password !== values.confirmation) {
      notify.error(PASSWORD_MISMATCH_TOAST);
      return;
    }

    try {
      await requestApi(`${AUTH_API_PATH}/${props.token}?action=${AUTH_ACTIONS.reset}`, "PATCH", { password: values.password });

      notify.success({
        title: "Password updated",
        message: "You can now sign in with your new password.",
      });
      router.push("/auth/login");
    } catch (error) {
      console.log(error);
      notify.error({
        title: "Couldn't update password",
        message: getErrorMessage(error, "We couldn't update your password. Please try again."),
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-start justify-center gap-4 w-full"
    >
      <Input
        label="New password"
        id="password"
        name="password"
        placeholder="New password"
        type="password"
        value={values.password}
        required={true}
        onChange={handleChange}
      />

      <Input
        label="Repeat new password"
        id="confirmation"
        name="confirmation"
        placeholder="Repeat new password"
        type="password"
        value={values.confirmation}
        required={true}
        onChange={handleChange}
      />

      <SubmitButton label="Update password" />
    </form>
  );
};

export default ResetForm;
