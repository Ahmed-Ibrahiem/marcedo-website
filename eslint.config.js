import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import importPlugin from "eslint-plugin-import";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{js,jsx}"],
    extends: [
      js.configs.recommended,
      reactHooks.configs["recommended-latest"],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: "latest",
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },
    rules: {
      "no-unused-vars": ["error", { varsIgnorePattern: "^([A-Z_]|motion$)" }],
    },
  },
  {
    files: ["src/**/*.{js,jsx}"],
    plugins: { import: importPlugin },
    settings: {
      "import/resolver": {
        // Teach the plugin how "@" maps to the src folder
        alias: {
          map: [["@", "./src"]],
          extensions: [".js", ".jsx", ".json"],
        },
      },
    },
    rules: {
      // Fails when a path doesn't exist OR its casing differs from the disk
      "import/no-unresolved": [
        "error",
        { caseSensitive: true, caseSensitiveStrict: true },
      ],
    },
  },
]);
