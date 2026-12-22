"use client";

import { Toaster } from "sonner";

const AppToaster = () => {
  return (
    <Toaster
      position="bottom-right"
      gap={10}
      closeButton={false}
      toastOptions={{
        unstyled: true,
        className: "w-full",
      }}
    />
  );
};

export default AppToaster;
