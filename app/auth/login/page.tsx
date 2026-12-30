import type { Metadata } from "next";
import AuthHeading from "@/components/auth/AuthHeading";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/login/LoginForm";
import { LOGIN_HEADER_LINK, LOGIN_POINTS } from "@/configs/auth.config";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to Indexia to place bets, track your streak, and join algorithm races.",
  alternates: {
    canonical: "/auth/login",
  },
};

const Login = () => {
  return (
    <AuthShell headline="Welcome back." highlight="Your streak is waiting." points={LOGIN_POINTS} headerLink={LOGIN_HEADER_LINK}>
      <AuthHeading
        title="Sign in"
        description="Enter your details to jump back into the arena."
      />
      <LoginForm />
    </AuthShell>
  );
};

export default Login;
