import type { MetadataApiSpecInfo } from "../contracts/utils/metadata/MetadataApiSpecInfo";
import type { RequestMethod } from "../types/RequestMethod";
import type { ApiSpecMetadataJson } from "./MetadataJson";
export declare function registerApiSpecMetadata(callback: () => ApiSpecMetadataJson[]): void;
export declare function getApiSpecMetadata(): {
    getApiSpec(endpoint: string, method: RequestMethod): ApiSpecMetadataJson | undefined;
    createMetadataApiSpecInfo(api_spec: ApiSpecMetadataJson): MetadataApiSpecInfo;
};
