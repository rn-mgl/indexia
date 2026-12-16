"use client";

import React from "react";
import type { UserContextValue } from "@/interfaces/user-context.interface";

export const UserContext = React.createContext<UserContextValue | null>(null);
