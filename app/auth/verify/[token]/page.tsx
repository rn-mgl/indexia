import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import VerifyForm from "@/components/auth/verify/VerifyForm";

export const metadata: Metadata = {
  title: "Confirm Email",
  description: "Confirm your email address to finish setting up your Indexia account.",
  alternates: {
    canonical: "/auth/verify",
  },
};

const POINTS = [
  "The link in your email does this automatically",
  "Links expire after 1 hour",
  "Each link can only be used once",
];

const Verify = async ({ params }: { params: Promise<{ token: string }> }) => {
  const { token } = await params;

  return (
    <AuthShell headline="Verifying" highlight="your email." points={POINTS}>
      <VerifyForm token={token} />
    </AuthShell>
  );
};

export default Verify;
