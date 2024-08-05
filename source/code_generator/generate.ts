import fs from "node:fs";
import {
	EntityCodeGenerator,
	type EntityCodeGeneratorInfo,
} from "./EntityCodeGenerator";

const SRC_PATH_BASE = `${process.cwd()}/src/`;

function makePath(file_path: string, type_name: string): string {
	const paths = file_path.substring(SRC_PATH_BASE.length).split(/\//g);
	paths.pop();
	paths.push(type_name);
	return paths.join("/");
}

function makeAlias(file_path: string, type_name: string): string {
	const paths = file_path.substring(SRC_PATH_BASE.length).split(/\//g);
	paths.pop();
	paths.push(type_name);
	return paths.join("_");
}

function makeImportPath(file_path: string): string {
	const path = file_path.substring(SRC_PATH_BASE.length).replace(/\.ts$/, "");
	return `../${path}`;
}

function createEntityPropertyMap(infos: EntityCodeGeneratorInfo[]) {
	const property_map: unknown[] = [];

	for (const info of infos) {
		const type_name = info.type_name;
		const path = makePath(info.file_path, type_name);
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
import type { MetadataJson } from "./MetadataJson";

export const EntityPropertyMap = new Map<string, MetadataJson>(
${JSON.stringify(property_map)}
);
`;

	fs.writeFileSync(
		`${SRC_PATH_BASE}/_metadata/EntityPropertyMap.ts`,
		file_content,
	);
}

function createEntityPropertySignature(infos: EntityCodeGeneratorInfo[]) {
	const import_statements: string[] = [];
	const signature: string[] = [];
	for (const info of infos) {
		const type_name = info.type_name;
		const import_path = makeImportPath(info.file_path);
		const path = makePath(info.file_path, type_name);
		const alias = makeAlias(info.file_path, type_name);
		import_statements.push(
			`import type { ${type_name} as ${alias} } from "${import_path}";`,
		);
		signature.push(`(path: "${path}"): BacklogEntityMetadata<${alias}>;`);
	}

	const file_content = `// automatically generated
import type { BacklogEntityMetadata } from "../utils/metadata/BacklogEntityMetadata";
${import_statements.join("\n")}

export type EntityPropertySignature = {
${signature.join("\n")}
};
`;

	fs.writeFileSync(
		`${SRC_PATH_BASE}/_metadata/EntityPropertySignature.ts`,
		file_content,
	);
}

function main() {
	// TODO: remove dup def
	const c = new EntityCodeGenerator("./tsconfig.cjs.json");

	const infos = c.visitAllFiles();
	createEntityPropertySignature(infos);
	createEntityPropertyMap(infos);
}

main();
