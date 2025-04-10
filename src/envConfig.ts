import { loadEnvConfig } from "@next/env";

// Load environment variables from .env* files
export const loadEnv = (): void => {
  const projectDir = process.cwd();
  loadEnvConfig(projectDir);
};
