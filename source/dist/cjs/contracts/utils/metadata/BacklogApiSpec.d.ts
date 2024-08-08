import type { MetaTypeKey } from "./MetaTypeKey";
import type { MetadataApiSpecInfo } from "./MetadataApiSpecInfo";
export interface BacklogApiSpec<T> {
    readonly info: MetadataApiSpecInfo;
    getEntityTypeKey(): MetaTypeKey<T>;
}
