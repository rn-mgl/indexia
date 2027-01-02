"use client";

import AuthHeading from "@/components/auth/AuthHeading";
import PrimaryLink from "@/components/auth/PrimaryLink";
import WaveLoader from "@/components/global/WaveLoader";
import Link from "next/link";
import React from "react";
import { AUTH_ACTIONS, AUTH_API_PATH, VERIFY_COPY } from "@/configs/auth.config";
import type { TokenFormProps } from "@/interfaces/auth.interface";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

const VerifyForm = (props: TokenFormProps) => {
  const [status, setStatus] = React.useState<keyof typeof VERIFY_COPY>("verifying");

  React.useEffect(() => {
    const token = props.token;

    if (!token) return;

    const verify = async () => {
      try {
        await requestApi(`${AUTH_API_PATH}/${token}?action=${AUTH_ACTIONS.verify}`, "PATCH");

        setStatus("success");
      } catch (error) {
        console.log(error);
        setStatus("failed");
        notify.error({
          title: "Verification failed",
          message: getErrorMessage(error, "We couldn't verify your email. Please try again."),
        });
      }
    };

    verify();
  }, [props.token]);

  return (
    <>
      <AuthHeading {...VERIFY_COPY[status]} />

      <div className="flex w-full flex-col items-center gap-4 font-body text-sm font-medium">
        {status === "verifying" && (
          <span className="text-primary">
            <WaveLoader size="lg" />
          </span>
        )}

        {status === "failed" && (
          <>
            <PrimaryLink href="/auth/sending" label="Send me a new link" />
            <Link href="/auth/register" className="w-full text-primary font-bold text-center">
              Use a different email
            </Link>
          </>
        )}

        {status === "success" && (
          <PrimaryLink href="/auth/login" label="Log In" />
        )}
      </div>
    </>
  );
};

export default VerifyForm;
