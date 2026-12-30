import type { Metadata } from "next";
import AuthHeading from "@/components/auth/AuthHeading";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/register/RegisterForm";
import { REGISTER_HEADER_LINK, REGISTER_POINTS } from "@/configs/auth.config";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your Indexia account and start betting play credits on algorithm races.",
  alternates: {
    canonical: "/auth/register",
  },
};

const Register = () => {
  return (
    <AuthShell headline="Start with" highlight="200 free credits." points={REGISTER_POINTS} headerLink={REGISTER_HEADER_LINK}>
      <AuthHeading
        title="Create your account"
        description="Free to play. Takes about ten seconds."
      />
      <RegisterForm />
    </AuthShell>
  );
};

export default Register;
