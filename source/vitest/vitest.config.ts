import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		watch: false,
		include: ["tests/**/*.{test}.?(c|m)[jt]s?(x)"],
	},
});
