import type { AUTH_PROVIDERS } from "@/configs/auth.config";

export type AuthProviderId = (typeof AUTH_PROVIDERS)[number]["id"];

export interface PrimaryLinkProps {
  href: string;
  label: string;
}

export interface AuthShellProps {
  headline: string;
  highlight: string;
  points: readonly string[];
  headerLink?: PrimaryLinkProps;
}

export interface AuthHeadingProps {
  title: string;
  description: string;
}

export interface TokenFormProps {
  token: string;
}

export interface EmailFormProps {
  path: string;
  buttonLabel: string;
  successMessage: string;
}

export interface AuthSuccess {
  response: Response;
}

export interface AuthError {
  code?: string;
  message?: string;
  status: number;
}

export interface AuthResult {
  error: AuthError | null;
}

export type AuthCall = (onSuccess: (context: AuthSuccess) => void) => Promise<AuthResult>;
