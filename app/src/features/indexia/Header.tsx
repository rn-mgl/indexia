"use client";

import Logo from "@/components/global/Logo";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/user.hook";
import { getErrorMessage, requestApi } from "@/utils/api.util";
import { notify } from "@/utils/toast.util";

const Header = () => {
  const router = useRouter();
  const { displayedCredits, isLoading } = useUser();

  const logout = async () => {
    try {
      await requestApi("/api/auth/logout", "POST");

      router.push("/");
    } catch (error) {
      console.log(error);
      notify.error({ title: "Couldn't sign out", message: getErrorMessage(error, "Please try again.") });
    }
  };

  return (
    <div className="w-full flex flex-col">
      <div className="w-full flex flex-row items-center justify-between text-sm p-4 l-s:text-base gap-4">
        <Logo />

        <button className="font-body text-text/50 text-xs" onClick={logout}>
          Sign Out
        </button>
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
