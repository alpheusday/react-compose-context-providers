import { defineConfig } from "@apst/oxlint";
import { commonPreset } from "@apst/oxlint/presets/common";
import { jsxPreset } from "@apst/oxlint/presets/jsx";
import { nodePreset } from "@apst/oxlint/presets/node";
import { reactPreset } from "@apst/oxlint/presets/react";
import { vitestPreset } from "@apst/oxlint/presets/vitest";

export default defineConfig(
    {
        options: {
            typeAware: true,
            typeCheck: true,
        },
        overrides: [
            {
                files: ["tests/**/*.ts", "tests/**/*.tsx"],
                rules: {
                    "unicorn/consistent-function-scoping": "off",
                },
            },
            {
                files: ["example/src/contexts/theme.tsx"],
                rules: {
                    // The effect applies the system preference after mount so server rendering stays at "light".
                    "react/set-state-in-effect": "off",
                },
            },
        ],
    },
    [commonPreset(), nodePreset(), reactPreset(), jsxPreset(), vitestPreset()],
);
