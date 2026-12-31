"use client";

import React from "react";
import { UserContext } from "@/contexts/UserContext";
import type { BaseUser } from "@/interfaces/user.interface";
import { fetchMe } from "@/utils/user.util";

export const UserProvider = (props: React.PropsWithChildren) => {
  const [user, setUser] = React.useState<BaseUser | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [displayedCredits, setDisplayedCredits] = React.useState(0);

  const creditsRef = React.useRef(0);
  const rafRef = React.useRef(0);
  const hasLoadedRef = React.useRef(false);

  const showCredits = React.useCallback((credits: number) => {
    creditsRef.current = credits;
    setDisplayedCredits(credits);
  }, []);

  const adjustCredits = React.useCallback(
    (delta: number) => showCredits(creditsRef.current + delta),
    [showCredits],
  );

  const animateCreditsTo = React.useCallback(
    (target: number) => {
      cancelAnimationFrame(rafRef.current);

      const start = creditsRef.current;
      const delta = target - start;

      if (delta === 0) return;

      const duration = Math.min(900, 250 + Math.abs(delta) * 4);
      const startedAt = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);

        showCredits(Math.round(start + delta * eased));

        if (progress < 1) rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [showCredits],
  );

  // Rounds are paid while the player is elsewhere, which leaves old credits here.
  const refreshUser = React.useCallback(async () => {
    // The first load is still on its way and will be just as fresh.
    if (!hasLoadedRef.current) return;

    try {
      const me = await fetchMe();

      setUser(me);
      animateCreditsTo(me.credits);
    } catch (error) {
      console.log(error);
    }
  }, [animateCreditsTo]);

  React.useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const me = await fetchMe();

        if (ignore) return;

        setUser(me);
        showCredits(me.credits);
      } catch (error) {
        console.log(error);
      } finally {
        if (!ignore) {
          hasLoadedRef.current = true;
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      ignore = true;
      cancelAnimationFrame(rafRef.current);
    };
  }, [showCredits]);

  return (
    <UserContext.Provider
      value={{ user, updateUser: setUser, refreshUser, isLoading, adjustCredits, animateCreditsTo, displayedCredits }}
    >
      {props.children}
    </UserContext.Provider>
  );
};
