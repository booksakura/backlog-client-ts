const path = require("node:path");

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
};

module.exports = (env, argv) => {
	if (argv.mode === "production") {
		config.output.filename = "backlog-client-ts.min.js"
	}
	return config;
};
