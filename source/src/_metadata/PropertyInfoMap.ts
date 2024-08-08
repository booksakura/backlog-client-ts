import type { MetadataTypeInfo } from "../contracts/utils/metadata/MetadataTypeInfo";
import { MetadataPropertyInfo as MetadataPropertyInfoImpl } from "../utils/metadata/MetadataPropertyInfo";
import { MetadataPropertyInfoTypeType } from "../utils/metadata/MetadataPropertyInfoTypeType";
import { MetadataTypeInfo as MetadataTypeInfoImpl } from "../utils/metadata/MetadataTypeInfo";
import type { EntityMetadataJson, MetadataJsonTypeInfo } from "./MetadataJson";

let entity_property = new Map<string, EntityMetadataJson>();

export function registerEntityMetadata(
	callback: () => Map<string, EntityMetadataJson>,
) {
	entity_property = new Map([...entity_property, ...callback()]);
}

export function getEntityProperty(
	path: string,
): EntityMetadataJson | undefined {
	const prop = entity_property.get(path);
	return prop;
}

export function createMetadataTypeInfo<T>(
	type_info_list: MetadataJsonTypeInfo[],
): MetadataTypeInfo<T>[] {
	return type_info_list.map(
		(v) =>
			new MetadataTypeInfoImpl(
				v.properties.map(
					(p) =>
						new MetadataPropertyInfoImpl(
							p.name as keyof T,
							p.types.map((t) => new MetadataPropertyInfoTypeType(t)),
							p.optional,
						),
				),
			),
	);
}
