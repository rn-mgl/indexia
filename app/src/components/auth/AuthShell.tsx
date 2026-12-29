import React from "react";
import Link from "next/link";
import Logo from "@/components/global/Logo";
import PlayCreditsBadge from "@/components/global/PlayCreditsBadge";
import type { AuthShellProps } from "@/interfaces/auth.interface";

const AuthShell = (props: React.PropsWithChildren<AuthShellProps>) => {
  const points = props.points.map((point) => (
    <div
      key={point}
      className="flex flex-row gap-2 text-sm text-text/50 font-light l-s:text-base font-body items-center justify-start"
    >
      <div className="w-2 h-2 rounded-full bg-primary"></div>
      <span>{point}</span>
    </div>
  ));

  return (
    <div className="w-full h-full flex flex-row items-center justify-center">
      <div className="w-full hidden t:flex p-4 t:p-8 bg-surface border-r border-text/10 h-full flex-col items-end justify-center gap-4 z-10">
        <div className="w-full h-full max-w-(--breakpoint-t) flex flex-col items-start justify-between">
          <Logo />

          <div className="flex flex-col gap-4 w-full">
            <p className="text-text font-bold text-3xl t:text-4xl l-s:text-5xl font-header">
              {props.headline} <br />
              <span className="text-primary">{props.highlight}</span>
            </p>

            <div className="w-full flex flex-col items-start gap-2">{points}</div>
          </div>

          <PlayCreditsBadge />
        </div>
      </div>

      <div className="flex flex-col items-center justify-between p-4 w-full h-full relative t:p-8">
        <div className="w-full flex flex-col items-center justify-between gap-8 h-full max-w-(--breakpoint-t)">
          <div className="aspect-square w-full max-w-96 bg-surface rounded-full absolute blur-3xl z-0 top-0 left-0"></div>

          <div className="w-full flex flex-row items-center justify-between text-sm l-s:text-base z-10 relative">
            <div className="t:hidden">
              <Logo />
            </div>

            <Link href="/" className="hidden t:block text-text/50 font-body text-xs l-s:text-sm">
              Back
            </Link>

            {props.headerLink && (
              <Link href={props.headerLink.href} className="text-text/50 font-body text-xs l-s:text-sm">
                {props.headerLink.label}
              </Link>
            )}
          </div>

          <div className="w-full flex flex-col max-w-(--breakpoint-m-l) z-10 gap-4">
            {props.children}
          </div>

          <div></div>

          <div className="aspect-square w-full max-w-72 bg-primary/5 rounded-full bottom-0 right-0 absolute blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default AuthShell;
