"use client";

import React from "react";
import { UserContext } from "@/contexts/UserContext";
import type { BaseUser } from "@/interfaces/user.interface";
import { fetchMe } from "@/utils/user.util";

export const UserProvider = (props: React.PropsWithChildren) => {
  const [user, setUser] = React.useState<BaseUser | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [displayedCredits, setDisplayedCredits] = React.useState(0);

  const displayedCreditsRef = React.useRef(0);
  const rafRef = React.useRef<number | null>(null);

  const syncDisplayedCredits = React.useCallback((value: number) => {
    displayedCreditsRef.current = value;
    setDisplayedCredits(value);
  }, []);

  const animateCreditsTo = React.useCallback((target: number) => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const start = displayedCreditsRef.current;
    const delta = target - start;

    if (delta === 0) return;

    const duration = Math.min(900, 250 + Math.abs(delta) * 4);
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(start + delta * eased);

      syncDisplayedCredits(next);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        syncDisplayedCredits(target);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [syncDisplayedCredits]);

  const applyUser = React.useCallback((nextUser: BaseUser) => {
    setUser(nextUser);
  }, []);

  const adjustCredits = React.useCallback((delta: number) => {
    setUser((previous) => {
      if (!previous) return previous;
      const next = { ...previous, credits: previous.credits + delta };
      syncDisplayedCredits(next.credits);
      return next;
    });
  }, [syncDisplayedCredits]);

  const refreshUser = React.useCallback(async () => {
    setIsLoading(true);
    try {
      const nextUser = await fetchMe();
      setUser(nextUser);
      syncDisplayedCredits(nextUser.credits);
    } finally {
      setIsLoading(false);
    }
  }, [syncDisplayedCredits]);

  React.useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const nextUser = await fetchMe();
        if (ignore) return;
        setUser(nextUser);
        syncDisplayedCredits(nextUser.credits);
      } catch (error) {
        console.log(error);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    load();

    return () => {
      ignore = true;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [syncDisplayedCredits]);

  return (
    <UserContext.Provider
      value={{
        user,
        isLoading,
        refreshUser,
        applyUser,
        adjustCredits,
        animateCreditsTo,
        displayedCredits,
      }}
    >
      {props.children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = React.useContext(UserContext);

  if (!context) {
    throw new Error("Can't use user context");
  }

  return context;
};
