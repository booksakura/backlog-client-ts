import type { RequestMethod } from "../types/RequestMethod";
import { MetadataApiSpecInfo } from "../utils/metadata/MetadataApiSpecInfo";
import type { ApiSpecMetadataJson } from "./MetadataJson";

const api_spec_list: ApiSpecMetadataJson[] = [];

export function registerApiSpecMetadata(callback: () => ApiSpecMetadataJson[]) {
	api_spec_list.push(...callback());
}

export function getApiSpec(
	endpoint: string,
	method: RequestMethod,
): ApiSpecMetadataJson | undefined {
	for (const spec of api_spec_list) {
		if (spec.endpoint === endpoint && spec.method === method) {
			return spec;
		}
	}
	return undefined;
}

export function createMetadataApiSpecInfo(
	api_spec: ApiSpecMetadataJson,
): MetadataApiSpecInfo {
	return new MetadataApiSpecInfo(
		api_spec.doc_url,
		api_spec.name,
		api_spec.title,
		api_spec.role,
		api_spec.method,
		api_spec.endpoint,
		api_spec.deprecated,
		api_spec.entity_path,
	);
}
