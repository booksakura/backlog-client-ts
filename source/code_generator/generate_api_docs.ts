import fs from "node:fs";
import { type ApiSpec, ApiSpecCodeGenerator } from "./ApiSpecCodeGenerator";

const PATH_BASE = `${process.cwd()}`;
const SRC_PATH_BASE = `${PATH_BASE}/src/`;

async function createApiSpec(ductments: ApiSpec[]) {
	const file_content = `// automatically generated
import { registerApiSpecMetadata } from "./ApiSpec";

export function loadMetaData() {
	registerApiSpecMetadata(() => {
		return ${JSON.stringify(ductments)};
	});
}
`;

	fs.writeFileSync(`${SRC_PATH_BASE}/_metadata/ApiSpecList.ts`, file_content);
}

async function generateApiSpec() {
	const c = new ApiSpecCodeGenerator();
	const ductments = await c.getAllDocuments();
	await createApiSpec(ductments);
}

async function main() {
	generateApiSpec();
}

main();
