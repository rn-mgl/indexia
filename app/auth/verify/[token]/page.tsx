import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import VerifyForm from "@/components/auth/verify/VerifyForm";
import { VERIFY_POINTS } from "@/configs/auth.config";

export const metadata: Metadata = {
  title: "Confirm Email",
  description: "Confirm your email address to finish setting up your Indexia account.",
  alternates: {
    canonical: "/auth/verify",
  },
};

const Verify = async ({ params }: { params: Promise<{ token: string }> }) => {
  const { token } = await params;

  return (
    <AuthShell headline="Verifying" highlight="your email." points={VERIFY_POINTS}>
      <VerifyForm token={token} />
    </AuthShell>
  );
};

export default Verify;
