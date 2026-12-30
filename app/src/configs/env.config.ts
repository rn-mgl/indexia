import type { EnvKey } from "@/interfaces/env.interface";

export const ENV_KEYS = ["SERVER_URL", "ORIGIN"] as const;

const validateEnv = (): Record<EnvKey, string> => {
  const env = {} as Record<EnvKey, string>;

  for (const key of ENV_KEYS) {
    const value = process.env[key];

    if (value === undefined) {
      throw new Error(`Environment ${key} is not set.`);
    }

    env[key] = value;
  }

  return env;
};

export const env = validateEnv();
