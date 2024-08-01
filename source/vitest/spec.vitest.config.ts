import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		watch: false,
		include: ["tests/**/*.spec.ts"],
		// include: ["tests/**/*.spec.{cjs,mjs,js,ts}"],
		// include: ["tests/**/*.{spec}.?(c|m)[jt]s?(x)"],
	},
});
