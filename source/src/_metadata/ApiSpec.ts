import type { RequestMethod } from "../types/RequestMethod";
import { BacklogApiSpec } from "../utils/metadata/BacklogApiSpec";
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

export function createBacklogApiSpec(
	api_spec: ApiSpecMetadataJson,
): BacklogApiSpec {
	return new BacklogApiSpec(api_spec);
}
