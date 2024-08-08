import fs from "node:fs";
import {
	ApiEntityCsvGenerator,
	type ApiSpec,
	type CsvRecord,
} from "./ApiSpecCodeGenerator";
import {
	EntityCodeGenerator,
	type EntityCodeGeneratorInfo,
} from "./EntityCodeGenerator";

class Generate {
	constructor(
		private options: {
			src_path_base: string;
			api_docs_path: string;
			csv_path: string;
		},
	) {}
	async main() {
		await Promise.all([this.generateApiSpec(), this.generateEntityCode()]);
	}

	private async generateApiSpec() {
		const documents = await this.readApiDocsData();

		const csv = new ApiEntityCsvGenerator(this.options.csv_path);

		const csv_data = new Map(
			(await csv.readApiEntityCsv()).map((v) => [this.ckey(v), v]),
		);

		await this.createApiSpec(documents, csv_data);
	}

	private ckey(v: { endpoint?: string; method?: string }) {
		return `${v.endpoint}@${v.method}`;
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

	private async createApiSpec(
		documents: ApiSpec[],
		csv_data: Map<string, CsvRecord>,
	) {
		const docs = documents.map((v) => {
			const data = csv_data.get(this.ckey(v));
			return {
				...v,
				...{
					entity_path: data?.path ?? "",
				},
			};
		});

		const file_content = `// automatically generated
import { registerApiSpecMetadata } from "./ApiSpec";

export function loadMetaData() {
	registerApiSpecMetadata(() => {
		return ${JSON.stringify(docs)};
	});
}
`;

		fs.writeFileSync(
			`${this.options.src_path_base}/_metadata/ApiSpecList.ts`,
			file_content,
		);
	}

	private async generateEntityCode() {
		const c = new EntityCodeGenerator("./tsconfig.cjs.json");

		const infos = c.visitAllFiles();
		await Promise.all([
			this.createEntityPath2TypeSignature(infos),
			this.createEntityPropertyMap(infos),
		]);
	}

	private async createEntityPath2TypeSignature(
		infos: EntityCodeGeneratorInfo[],
	) {
		const import_statements: string[] = [];
		const signature: string[] = [];
		for (const info of infos) {
			const type_name = info.type_name;
			const import_path = this.makeImportPath(info.file_path);
			const path = this.makePath(info.file_path, type_name);
			const alias = this.makeAlias(info.file_path, type_name);
			import_statements.push(
				`import type { ${type_name} as ${alias} } from "${import_path}";`,
			);
			signature.push(`(path: "${path}"): MetaTypeKey<${alias}>;`);
			signature.push(`(path: "${path}[]"): MetaTypeKey<${alias}[]>;`); // array type
		}

		const file_content = `// automatically generated
import type { MetaTypeKey } from "../contracts/utils/metadata/MetaTypeKey";
${import_statements.join("\n")}

export type EntityPath2TypeSignature = {
${signature.join("\n")}
};
`;

		fs.writeFileSync(
			`${this.options.src_path_base}/_metadata/EntityPath2TypeSignature.ts`,
			file_content,
		);
	}

	private async createEntityPropertyMap(infos: EntityCodeGeneratorInfo[]) {
		const property_map: unknown[] = [];

		for (const info of infos) {
			const type_name = info.type_name;
			const path = this.makePath(info.file_path, type_name);
			property_map.push([
				path,
				{
					path: path,
					type_name: type_name,
					type_info_list: info.type_info_list,
				},
			]);
		}

		const file_content = `// automatically generated
import { registerEntityMetadata } from "./PropertyInfoMap";

export function loadMetaData() {
	registerEntityMetadata(() => {
		return new Map(${JSON.stringify(property_map)});
	});
}
`;

		fs.writeFileSync(
			`${this.options.src_path_base}/_metadata/EntityPropertyMap.ts`,
			file_content,
		);
	}

	private makePath(file_path: string, type_name: string): string {
		const paths = file_path
			.substring(this.options.src_path_base.length)
			.split(/\//g);
		paths.pop();
		paths.push(type_name);
		return paths.join("/");
	}

	private makeAlias(file_path: string, type_name: string): string {
		const paths = file_path
			.substring(this.options.src_path_base.length)
			.split(/\//g);
		paths.pop();
		paths.push(type_name);
		return paths.join("_");
	}

	private makeImportPath(file_path: string): string {
		const path = file_path
			.substring(this.options.src_path_base.length)
			.replace(/\.ts$/, "");
		return `../${path}`;
	}
}

function main() {
	const PATH_BASE = `${process.cwd()}`;
	const SRC_PATH_BASE = `${PATH_BASE}/src/`;
	//
	const CSV_PATH = `${PATH_BASE}/code_generator/data/api-entity-path.csv`;
	const API_DOCS_PATH = `${PATH_BASE}/code_generator/data/api-docs.json`;
	new Generate({
		src_path_base: SRC_PATH_BASE,
		api_docs_path: API_DOCS_PATH,
		csv_path: CSV_PATH,
	}).main();
}

main();
