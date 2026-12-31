"use client";

import Input from "@/components/form/Input";
import SubmitButton from "@/components/form/SubmitButton";
import { useForm } from "@/hooks/form.hook";
import { useRouter } from "next/navigation";
import React from "react";
import { AUTH_ACTIONS, AUTH_API_PATH } from "@/configs/auth.config";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

const RegisterForm = () => {
  const { values, handleChange } = useForm({ name: "", email: "", password: "" });

  const router = useRouter();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await requestApi(`${AUTH_API_PATH}?action=${AUTH_ACTIONS.register}`, "POST", values);

      router.push("/auth/sending");
    } catch (error) {
      console.log(error);
      notify.error({
        title: "Registration failed",
        message: getErrorMessage(error, "We couldn't create your account. Please try again."),
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-start justify-center gap-4 w-full"
    >
      <Input
        label="Name"
        id="name"
        name="name"
        placeholder="Name"
        type="text"
        value={values.name}
        required={true}
        onChange={handleChange}
      />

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

      <Input
        label="Password"
        id="password"
        name="password"
        placeholder="Password"
        type="password"
        value={values.password}
        required={true}
        onChange={handleChange}
      />

      <SubmitButton label="Create account" />
    </form>
  );
};

export default RegisterForm;
