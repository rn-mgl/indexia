import type { Metadata } from "next";
import Link from "next/link";
import AuthHeading from "@/components/auth/AuthHeading";
import AuthShell from "@/components/auth/AuthShell";
import ResendForm from "@/components/auth/sending/ResendForm";

export const metadata: Metadata = {
  title: "Verify Your Email",
  description: "Confirm your email address to activate your Indexia account.",
  alternates: {
    canonical: "/auth/sending",
  },
};

const POINTS = [
  "Keeps your credits and streak safe",
  "Secure token",
  "Takes less than a minute",
];

const Sending = () => {
  return (
    <AuthShell headline="One quick step" highlight="Confirm your email." points={POINTS}>
      <AuthHeading
        title="Check your inbox"
        description="We sent a verification link to you. Click it to activate your account. The link expires in 1 hour."
      />
      <ResendForm />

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
