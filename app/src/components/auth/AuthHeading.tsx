import type { AuthHeadingProps } from "@/interfaces/auth.interface";

const AuthHeading = (props: AuthHeadingProps) => (
  <div className="flex flex-col gap-2 w-full">
    <p className="text-text font-bold text-3xl t:text-4xl l-s:text-5xl font-header">{props.title}</p>
    <p className="text-sm text-text/50 font-light l-s:text-base font-body">{props.description}</p>
  </div>
);

export default AuthHeading;
