import React from "react";
import { UserContext } from "@/contexts/UserContext";

export const useUser = () => {
  const context = React.useContext(UserContext);

  if (!context) {
    throw new Error("Can't use user context");
  }

  return context;
};
