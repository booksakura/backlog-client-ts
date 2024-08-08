import fs from "node:fs";
import {
	ApiEntityCsvGenerator,
	type ApiSpec,
	ApiSpecCodeGenerator,
} from "./ApiSpecCodeGenerator";

class GenerateApiDocs {
	constructor(
		private options: {
			api_docs_path: string;
			csv_path: string;
		},
	) {}

	async main() {
		await this.generateApiJsonData();
	}

	private async generateApiJsonData() {
		const documents = await new ApiSpecCodeGenerator().getAllDocuments();
		// const documents = await this.readApiDocsData();

		const csv = new ApiEntityCsvGenerator(this.options.csv_path);

		await Promise.all([
			this.writeApiDocsData(documents),
			csv.updateApiEntityCsv(documents),
		]);
	}

	private async readApiDocsData(): Promise<ApiSpec[]> {
		if (!fs.existsSync(this.options.api_docs_path)) {
			return [];
		}
		const contents = fs.readFileSync(this.options.api_docs_path, {
			encoding: "utf8",
		});
		return JSON.parse(contents);
	}

	private async writeApiDocsData(documents: ApiSpec[]) {
		fs.writeFileSync(this.options.api_docs_path, JSON.stringify(documents), {
			encoding: "utf8",
		});
	}
}

function main() {
	const PATH_BASE = `${process.cwd()}`;
	const API_DOCS_PATH = `${PATH_BASE}/code_generator/data/api-docs.json`;
	const CSV_PATH = `${PATH_BASE}/code_generator/data/api-entity-path.csv`;

	new GenerateApiDocs({
		api_docs_path: API_DOCS_PATH,
		csv_path: CSV_PATH,
	}).main();
}

main();
