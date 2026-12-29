import type { Metadata } from "next";
import AuthHeading from "@/components/auth/AuthHeading";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/register/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create your Indexia account and start betting play credits on algorithm races.",
  alternates: {
    canonical: "/auth/register",
  },
};

const HEADER_LINK = { href: "/auth/login", label: "Sign in" };

const POINTS = [
  "No card, no real money",
  "Sorting, search and maze races",
  "A new round every 5 minutes",
];

const Register = () => {
  return (
    <AuthShell headline="Start with" highlight="200 free credits." points={POINTS} headerLink={HEADER_LINK}>
      <AuthHeading
        title="Create your account"
        description="Free to play. Takes about ten seconds."
      />
      <RegisterForm />
    </AuthShell>
  );
};

export default Register;
