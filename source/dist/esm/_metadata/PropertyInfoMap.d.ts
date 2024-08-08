import type { MetadataTypeInfo } from "../contracts/utils/metadata/MetadataTypeInfo";
import type { EntityMetadataJson, MetadataJsonTypeInfo } from "./MetadataJson";
export declare function registerEntityMetadata(callback: () => Map<string, EntityMetadataJson>): void;
export declare function getEntityPropertyMetadata(): {
    getEntityProperty(path: string): EntityMetadataJson | undefined;
    createMetadataTypeInfo<T>(type_info_list: MetadataJsonTypeInfo[]): MetadataTypeInfo<T>[];
};
