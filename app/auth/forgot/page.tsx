import type { Metadata } from "next";
import Link from "next/link";
import AuthHeading from "@/components/auth/AuthHeading";
import AuthShell from "@/components/auth/AuthShell";
import EmailForm from "@/components/auth/EmailForm";
import { AUTH_ACTIONS, AUTH_API_PATH, FORGOT_POINTS } from "@/configs/auth.config";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Get a link by email to choose a new password for your Indexia account.",
  alternates: {
    canonical: "/auth/forgot",
  },
};

const Forgot = () => {
  return (
    <AuthShell headline="Locked out?" highlight="Let's get you back in." points={FORGOT_POINTS}>
      <AuthHeading
        title="Forgot password"
        description="Enter your email and we'll send you a link to choose a new password."
      />
      <EmailForm
        path={`${AUTH_API_PATH}?action=${AUTH_ACTIONS.forgot}`}
        buttonLabel="Send reset link"
        successMessage="If that email has an account, the reset link is on its way."
      />

      <p className="text-xs text-text/30 font-light font-body">
        Remembered it?{" "}
        <Link href="/auth/login" className="text-primary font-normal">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
};

export default Forgot;
