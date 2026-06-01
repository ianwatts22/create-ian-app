import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      ".next/**",
      ".output/**",
      ".vercel/**",
      ".convex/**",
      "convex/_generated/**",
      ".agents/**",
      "tmp/**",
    ],
  },
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "no-restricted-imports": [
        "warn",
        {
          patterns: [
            { group: ["lodash", "lodash/*", "lodash-es", "lodash-es/*"], message: "Use es-toolkit instead of lodash" },
            { group: ["moment", "moment/*"], message: "Use date-fns instead of moment" },
          ],
        },
      ],
    },
  },
);
