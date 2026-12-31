"use client";

import Input from "@/components/form/Input";
import SubmitButton from "@/components/form/SubmitButton";
import { AUTH_ACTIONS, AUTH_API_PATH, AUTH_PROVIDERS } from "@/configs/auth.config";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "@/hooks/form.hook";
import ApiError from "@/libs/api.lib";
import { auth } from "@/libs/auth.lib";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

const LoginForm = () => {
  const { values, handleChange } = useForm({ email: "", password: "" });

  const router = useRouter();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await requestApi(`${AUTH_API_PATH}?action=${AUTH_ACTIONS.login}`, "POST", values);

      router.push("/indexia");
    } catch (error) {
      console.log(error);

      // Signed up but not verified yet.
      if (error instanceof ApiError && error.status === 403) router.push("/auth/sending");

      notify.error({
        title: "Sign in failed",
        message: getErrorMessage(error, "We couldn't sign you in. Please try again."),
      });
    }
  };

  const handleProvider = async (provider: "google" | "github") => {
    try {
      await auth.signIn.social(
        {
          provider: provider,
          callbackURL: `${process.env.APP_URL}/indexia`,
        },
        {
          headers: {
            "content-type": "application/json",
          },
        },
      );
    } catch (error) {
      console.log(error);
    }
  };

  const providerButtons = AUTH_PROVIDERS.map((provider) => (
    <button
      key={provider.id}
      onClick={() => handleProvider(provider.id)}
      type="button"
      className="w-full border-text/10 bg-surface p-2 rounded-lg text-text text-xs font-body border"
    >
      {provider.label}
    </button>
  ));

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

      <Link href="/auth/forgot" className="self-end text-xs text-text/50 font-body transition-colors hover:text-text">
        Forgot password?
      </Link>

      <SubmitButton label="Sign in" />

      <div className="w-full flex flex-row gap-2 items-center justify-center text-text/50 text-xs font-body font-light">
        <div className="w-full border border-text/10 h-0" />
        <p>or</p>
        <div className="w-full border border-text/10 h-0" />
      </div>

      <div className="w-full flex flex-row items-center justify-between gap-2">
        {providerButtons}
      </div>
    </form>
  );
};

export default LoginForm;
