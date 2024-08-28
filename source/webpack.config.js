const path = require("node:path");
const DtsBundlePlugin = require("dts-bundle");

const config = {
	mode: "production",
	entry: "./src/index.ts",
	output: {
		path: path.resolve(__dirname, "dist", "umd"),
		filename: "backlog-client-ts.js",
		library: "BacklogClientTs",
		libraryTarget: "umd",
	},
	devtool: "source-map",
	module: {
		rules: [
			{
				test: /\.tsx?$/,
				exclude: /node_modules/,
				use: {
					loader: "ts-loader",
					options: {
						configFile: "tsconfig.umd.json",
					},
				},
			},
		],
	},
	resolve: {
		extensions: [".ts", ".tsx", ".js"],
	},
	plugins: [
		{
			apply: (compiler) => {
				compiler.hooks.done.tap("DtsBundlePlugin", (stats) => {
					DtsBundlePlugin.bundle({
						name: "BacklogClientTs",
						main: "./out/umd/index.d.ts",
						out: path.resolve(
							__dirname,
							"dist",
							"umd",
							"backlog-client-ts.d.ts",
						),
						removeSource: true,
						outputAsModuleFolder: false,
					});
				});
			},
		},
	],
};

module.exports = (env, argv) => {
	if (argv.mode === "production") {
		config.output.filename = "backlog-client-ts.min.js";
	}
	return config;
};
