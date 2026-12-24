import { FlatCompat } from "@eslint/eslintrc"

const compat = new FlatCompat({ baseDirectory: import.meta.dirname })

const config = [
  // Leftovers from v1, in case they were not deleted.
  { ignores: ["components/ui/**", "components/theme-provider.tsx", "hooks/**", "lib/**", "styles/**", ".next/**", "next-env.d.ts"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
]

export default config
