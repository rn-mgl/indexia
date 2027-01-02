import React from "react";
import { useRouter } from "next/navigation";

// For anything that sends. It stays busy until the answer is here and, when that
// leads to another page, until that page is on screen.
export const useSubmit = () => {
  const router = useRouter();
  const [isSending, setIsSending] = React.useState(false);
  const [isLeaving, startLeaving] = React.useTransition();

  // A second click can come before the button is redrawn as disabled.
  const isSendingRef = React.useRef(false);
  const focusedRef = React.useRef<Element | null>(null);

  const isBusy = isSending || isLeaving;

  // Locking a form drops the keyboard focus, so it goes back where it was.
  React.useEffect(() => {
    if (isBusy) return;

    if (document.activeElement === document.body && focusedRef.current instanceof HTMLElement) {
      focusedRef.current.focus({ preventScroll: true });
    }

    focusedRef.current = null;
  }, [isBusy]);

  const submit = async (action: () => Promise<void>) => {
    if (isSendingRef.current || isLeaving) return;

    isSendingRef.current = true;
    focusedRef.current = document.activeElement;
    setIsSending(true);

    try {
      await action();
    } finally {
      isSendingRef.current = false;
      setIsSending(false);
    }
  };

  const leaveTo = (path: string) => startLeaving(() => router.push(path));

  return { isBusy, submit, leaveTo };
};
