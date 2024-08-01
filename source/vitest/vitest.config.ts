import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		// watch: false,
		include: ["tests/**/*.test.ts"],
		// include: ["tests/**/*.test.{cjs,mjs,js,ts}"],
		// include: ["tests/**/*.test.?(c|m)[jt]s?(x)"],
	},
});
