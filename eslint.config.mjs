import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Next brings these plugins along and switches on a few of their rules. docs/code-style.md says what the rest is for.
const accessibility = nextVitals.find(({ plugins }) => plugins?.["jsx-a11y"]).plugins["jsx-a11y"].configs.recommended
  .rules;

/** Which layer may not be used from where. */
const layer = (files, ...above) => ({
  files,
  rules: {
    "no-restricted-imports": [
      "error",
      { patterns: [{ group: above, message: "A layer uses only what is below it: docs/code-style.md." }] },
    ],
  },
});

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // A comment in a file, such as "eslint no-console: off", counts for nothing and is itself reported.
  { linterOptions: { noInlineConfig: true } },
  { rules: { "import/no-cycle": "error", "import/no-duplicates": "error" } },
  // Everywhere, so that a new folder is no way around it.
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      ...accessibility,
      "no-console": "error",
      "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
    },
  },
  { files: ["src/**/*.{js,jsx,mjs,cjs}"], rules: { "no-console": "error" } },
  { files: ["src/lib/log.ts"], rules: { "no-console": "off" } },
  layer(["src/content/**"], "**/lib/*", "**/components/*", "**/features/*", "**/app/*"),
  layer(["src/lib/**"], "**/components/*", "**/features/*", "**/app/*"),
  layer(["src/components/**"], "**/features/*", "**/app/*"),
  {
    files: ["src/features/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/features/*", "**/app/*", "../*"],
              message:
                "A page uses only its own folder, as './Name', and what is shared, as '@/components/Name': docs/code-style.md.",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", ".claude/worktrees/**"]),
]);
