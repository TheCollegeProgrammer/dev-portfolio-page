import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "reff/**",
  ]),
  {
    files: [
      "src/components/projects/F1RacingTelemetry.jsx",
      "src/components/projects/SpotifyDataReconstruction.jsx",
      "src/components/skills/ToolkitLivingCards.jsx",
    ],
    rules: {
      "@next/next/no-img-element": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);

export default eslintConfig;
