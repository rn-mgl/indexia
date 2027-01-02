"use client";

import BusyLabel from "@/components/form/BusyLabel";
import Form from "@/components/form/Form";
import Input from "@/components/form/Input";
import SubmitButton from "@/components/form/SubmitButton";
import { AUTH_ACTIONS, AUTH_API_PATH, AUTH_PROVIDERS } from "@/configs/auth.config";
import Link from "next/link";
import React from "react";
import { useForm } from "@/hooks/form.hook";
import { useLoginNotice } from "@/hooks/notice.hook";
import { useSubmit } from "@/hooks/submit.hook";
import type { AuthProviderId } from "@/interfaces/auth.interface";
import ApiError from "@/libs/api.lib";
import { auth } from "@/libs/auth.lib";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

const LoginForm = () => {
  const { values, handleChange } = useForm({ email: "", password: "" });

  const { isBusy, submit, leaveTo } = useSubmit();
  const [openingProvider, setOpeningProvider] = React.useState<AuthProviderId | "">("");

  useLoginNotice();

  const handleSubmit = () =>
    submit(async () => {
      try {
        await requestApi(`${AUTH_API_PATH}?action=${AUTH_ACTIONS.login}`, "POST", values);

        leaveTo("/indexia");
      } catch (error) {
        console.log(error);

        // Signed up but not verified yet.
        if (error instanceof ApiError && error.status === 403) leaveTo("/auth/sending");

        notify.error({
          title: "Sign in failed",
          message: getErrorMessage(error, "We couldn't sign you in. Please try again."),
        });
      }
    });

  // Coming back from GitHub or Google can show this page as it was left.
  React.useEffect(() => {
    const unlock = (event: PageTransitionEvent) => {
      if (event.persisted) setOpeningProvider("");
    };

    window.addEventListener("pageshow", unlock);

    return () => window.removeEventListener("pageshow", unlock);
  }, []);

  const handleProvider = async (provider: AuthProviderId) => {
    setOpeningProvider(provider);

    const { error } = await auth.signIn
      .social({ provider, callbackURL: `${process.env.APP_URL}/indexia` })
      .catch((error: unknown) => ({ error }));

    // Without an error the browser is already on its way to the provider.
    if (!error) return;

    console.log(error);
    setOpeningProvider("");
    notify.error({ title: "Sign in failed", message: "We couldn't open that sign-in page. Please try again." });
  };

  const providerButtons = AUTH_PROVIDERS.map((provider) => (
    <button
      key={provider.id}
      onClick={() => handleProvider(provider.id)}
      type="button"
      className="w-full border-text/10 bg-surface p-2 rounded-lg text-text text-xs font-body border transition-opacity disabled:opacity-50"
    >
      <BusyLabel isBusy={openingProvider === provider.id} label={provider.label} busyLabel="Opening" />
    </button>
  ));

  return (
    <Form isBusy={isBusy || openingProvider !== ""} onSubmit={handleSubmit} className="flex flex-col items-start justify-center gap-4 w-full">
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

      <SubmitButton label="Sign in" busyLabel="Signing in" isBusy={isBusy} />

      <div className="w-full flex flex-row gap-2 items-center justify-center text-text/50 text-xs font-body font-light">
        <div className="w-full border border-text/10 h-0" />
        <p>or</p>
        <div className="w-full border border-text/10 h-0" />
      </div>

      <div className="w-full flex flex-row items-center justify-between gap-2">
        {providerButtons}
      </div>
    </Form>
  );
};

export default LoginForm;
