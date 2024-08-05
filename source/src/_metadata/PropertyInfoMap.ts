import { MetadataPropertyInfo } from "../utils/metadata/MetadataPropertyInfo";
import { MetadataPropertyInfoTypeType } from "../utils/metadata/MetadataPropertyInfoTypeType";
import { MetadataTypeInfo } from "../utils/metadata/MetadataTypeInfo";
import { EntityPropertyMap } from "./EntityPropertyMap";
import type { MetadataJson, MetadataJsonTypeInfo } from "./MetadataJson";

export function getEntityProperty(path: string): MetadataJson | undefined {
	const prop = EntityPropertyMap.get(path);
	return prop;
}

export function createMetadataTypeInfo<T extends object>(
	type_info_list: MetadataJsonTypeInfo[],
): MetadataTypeInfo<T>[] {
	return type_info_list.map(
		(v) =>
			new MetadataTypeInfo(
				v.properties.map(
					(p) =>
						new MetadataPropertyInfo(
							p.name as keyof T,
							p.types.map((t) => new MetadataPropertyInfoTypeType(t)),
							p.optional,
						),
				),
			),
	);
}
