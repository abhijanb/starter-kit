const mustHaveEnv = {
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  VITE_APP_NAME: import.meta.env.VITE_APP_NAME,
};

type MustHaveEnv = typeof mustHaveEnv;

function validate(env: Record<string, string | undefined>): asserts env is MustHaveEnv {
  const missing = Object.entries(env)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
}

validate(mustHaveEnv);

export const env = {
  apiBaseUrl: mustHaveEnv.VITE_API_BASE_URL,
  appName: mustHaveEnv.VITE_APP_NAME,
};
