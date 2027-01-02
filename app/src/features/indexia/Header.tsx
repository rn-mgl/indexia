"use client";

import Logo from "@/components/global/Logo";
import BusyLabel from "@/components/form/BusyLabel";
import Avatar from "@/components/user/Avatar";
import { AUTH_ACTIONS, AUTH_API_PATH } from "@/configs/auth.config";
import { PROFILE_PATH } from "@/configs/profile.config";
import Link from "next/link";
import { useSubmit } from "@/hooks/submit.hook";
import { useUser } from "@/hooks/user.hook";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

const Header = () => {
  const { isBusy, submit, leaveTo } = useSubmit();
  const { user, displayedCredits, isLoading } = useUser();

  const logout = () =>
    submit(async () => {
      try {
        await requestApi(`${AUTH_API_PATH}/me?action=${AUTH_ACTIONS.session}`, "DELETE");

        leaveTo("/");
      } catch (error) {
        console.log(error);
        notify.error({ title: "Couldn't sign out", message: getErrorMessage(error, "Please try again.") });
      }
    });

  return (
    <div className="w-full flex flex-col">
      <div className="w-full flex flex-row items-center justify-between text-sm p-4 l-s:text-base gap-4">
        <Logo />

        <div className="flex flex-row items-center gap-4">
          <Link
            href={PROFILE_PATH}
            aria-label="Your profile"
            className="rounded-full border-2 border-text/20 transition-colors hover:border-primary"
          >
            <Avatar name={user?.name ?? ""} imageUrl={user?.image ?? null} size="sm" />
          </Link>

          <button type="button" disabled={isBusy} className="font-body text-text/50 text-xs" onClick={logout}>
            <BusyLabel isBusy={isBusy} label="Sign Out" busyLabel="Signing out" />
          </button>
        </div>
      </div>
      <div className="w-full flex flex-col items-start justify-between text-sm p-4 l-s:text-base gap-4">
        <div className="flex flex-row items-center justify-between gap-4 font-body l-s:text-sm">
          <div className="p-2 rounded-lg border-text/10 border bg-surface text-text flex flex-row gap-2 items-center">
            <p>🪙</p>

            <div className="font-body leading-4">
              <p className="text-text/50 text-xs tracking-widest">
                CREDITS
              </p>
              <p className="font-bold tabular-nums">
                {isLoading ? "..." : displayedCredits.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
