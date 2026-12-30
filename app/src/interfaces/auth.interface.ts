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
