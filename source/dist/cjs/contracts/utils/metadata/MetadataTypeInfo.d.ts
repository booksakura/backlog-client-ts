import type { MatchDetail } from "./MatchDetail";
import type { MetadataPropertyInfo } from "./MetadataPropertyInfo";
export interface MetadataTypeInfo<T> {
    matchType(value: unknown, options?: {
        strict: boolean;
    }): value is MetadataTypeInfo<T>;
    matchTypeDetail(value: unknown): MatchDetail;
    getPropertyInfoByName(prop_name: string | keyof T): MetadataPropertyInfo<T> | undefined;
}
