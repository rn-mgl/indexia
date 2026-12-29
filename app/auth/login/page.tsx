import type { Metadata } from "next";
import AuthHeading from "@/components/auth/AuthHeading";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/login/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to Indexia to place bets, track your streak, and join algorithm races.",
  alternates: {
    canonical: "/auth/login",
  },
};

const HEADER_LINK = { href: "/auth/register", label: "Sign up" };

const POINTS = [
  "Pick up where your last round ended",
  "Every game keeps its own win streak",
  "A new round starts every 5 minutes",
];

const Login = () => {
  return (
    <AuthShell headline="Welcome back." highlight="Your streak is waiting." points={POINTS} headerLink={HEADER_LINK}>
      <AuthHeading
        title="Sign in"
        description="Enter your details to jump back into the arena."
      />
      <LoginForm />
    </AuthShell>
  );
};

export default Login;
