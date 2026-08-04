// ESLint configuration (flat config)
import prettier from "eslint-config-prettier";

export default [
  // Global ignores
  {
    ignores: ["dist/", "node_modules/", "coverage/", "uploads/"],
  },
  {
    files: ["**/*.js", "**/*.mjs", "**/*.cjs"],
  },
  prettier,
];
