"use client";

import AuthHeading from "@/components/auth/AuthHeading";
import Link from "next/link";
import React from "react";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

const STATUS_COPY = {
  verifying: {
    title: "Verifying your email...",
    description: "Hang tight, this only takes a moment.",
  },
  success: {
    title: "Email verified",
    description: "You can proceed to log in",
  },
  failed: {
    title: "This link isn't valid",
    description: "It may have been copied incorrectly, or it was already used. Request a fresh link to continue.",
  },
};

const PRIMARY_LINK = "w-full p-2 rounded-lg bg-primary text-background font-bold text-center";

const VerifyForm = (props: { token: string }) => {
  const [status, setStatus] = React.useState<keyof typeof STATUS_COPY>("verifying");

  React.useEffect(() => {
    const token = props.token;

    if (!token) return;

    const verify = async () => {
      try {
        await requestApi(`/api/auth/verify/${token}`, "POST");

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
      <AuthHeading {...STATUS_COPY[status]} />

      <div className="flex w-full flex-col items-center gap-4 font-body text-sm font-medium">
        {status === "failed" && (
          <>
            <Link href="/auth/sending" className={PRIMARY_LINK}>
              Send me a new link
            </Link>
            <Link href="/auth/register" className="w-full text-primary font-bold text-center">
              Use a different email
            </Link>
          </>
        )}

        {status === "success" && (
          <Link href="/auth/login" className={PRIMARY_LINK}>
            Log In
          </Link>
        )}
      </div>
    </>
  );
};

export default VerifyForm;
