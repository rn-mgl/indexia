import type { Metadata } from "next";
import Link from "next/link";
import AuthHeading from "@/components/auth/AuthHeading";
import AuthShell from "@/components/auth/AuthShell";
import EmailForm from "@/components/auth/EmailForm";
import { AUTH_ACTIONS, AUTH_API_PATH, SENDING_POINTS } from "@/configs/auth.config";

export const metadata: Metadata = {
  title: "Verify Your Email",
  description: "Confirm your email address to activate your Indexia account.",
  alternates: {
    canonical: "/auth/sending",
  },
};

const Sending = () => {
  return (
    <AuthShell headline="One quick step" highlight="Confirm your email." points={SENDING_POINTS}>
      <AuthHeading
        title="Check your inbox"
        description="We sent a verification link to you. Click it to activate your account. The link expires in 1 hour."
      />
      <EmailForm
        path={`${AUTH_API_PATH}?action=${AUTH_ACTIONS.sending}`}
        buttonLabel="Send"
        successMessage="Check your inbox for the verification link."
      />

      <p className="text-xs text-text/30 font-light font-body">
        Already verified?{" "}
        <Link href="/auth/login" className="text-primary font-normal">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
};

export default Sending;
