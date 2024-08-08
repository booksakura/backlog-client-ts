import type { MetadataApiSpecInfo } from "../contracts/utils/metadata/MetadataApiSpecInfo";
import type { RequestMethod } from "../types/RequestMethod";
import { MetadataApiSpecInfo as MetadataApiSpecInfoImpl } from "../utils/metadata/MetadataApiSpecInfo";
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
	return new MetadataApiSpecInfoImpl(api_spec);
}
