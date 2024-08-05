import type { MetadataPropertyInfoTypeType } from "../utils/metadata/MetadataPropertyInfoTypeType";

type MetadataJsonPropertyInfoType = MetadataPropertyInfoTypeType["type"];

export interface MetadataJson {
	path: string;
	type_name: string;
	type_info_list: MetadataJsonTypeInfo[];
}

export interface MetadataJsonTypeInfo {
	properties: MetadataJsonPropertyInfo[];
}

export interface MetadataJsonPropertyInfo {
	name: string;
	types: MetadataJsonPropertyInfoType[];
	optional: boolean;
}
