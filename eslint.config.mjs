// ESLint configuration (flat config)
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export default tseslint.config(
  // Global ignores
  {
    ignores: ["dist/", "node_modules/", "coverage/", "uploads/"],
  },
  // Base config for all TypeScript files
  ...tseslint.configs.recommended,
  prettier,
  {
    rules: {
      // Warn on explicit any, but allow it where necessary
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
);
