import type { Metadata } from "next";
import Link from "next/link";
import AuthHeading from "@/components/auth/AuthHeading";
import AuthShell from "@/components/auth/AuthShell";
import ResetForm from "@/components/auth/reset/ResetForm";
import { RESET_POINTS } from "@/configs/auth.config";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Choose a new password for your Indexia account.",
  // The address holds the reset token, so it is never passed on to other sites.
  referrer: "no-referrer",
};

const Reset = async (props: PageProps<"/auth/reset/[token]">) => {
  const { token } = await props.params;

  return (
    <AuthShell headline="Almost there." highlight="Pick a new password." points={RESET_POINTS}>
      <AuthHeading title="New password" description="Choose a new password, then sign in with it." />
      <ResetForm token={token} />

      <p className="text-xs text-text/30 font-light font-body">
        Link not working?{" "}
        <Link href="/auth/forgot" className="text-primary font-normal">
          Send a new one
        </Link>
      </p>
    </AuthShell>
  );
};

export default Reset;
