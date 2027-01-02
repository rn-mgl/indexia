import React from "react";
import { LOGIN_NOTICES, LOGIN_PATH } from "@/configs/auth.config";
import { notify } from "@/utils/toast.util";

// Tells players who were sent to the login page why they are there.
export const useLoginNotice = () => {
  React.useEffect(() => {
    const notice = LOGIN_NOTICES[new URLSearchParams(window.location.search).get("notice") ?? ""];

    if (!notice) return;

    // The toaster mounts after this page, so it isn't listening yet.
    const timeoutId = setTimeout(() => {
      notify.info(notice);
      // Refreshing shouldn't say it again.
      window.history.replaceState(null, "", LOGIN_PATH);
    });

    return () => clearTimeout(timeoutId);
  }, []);
};
