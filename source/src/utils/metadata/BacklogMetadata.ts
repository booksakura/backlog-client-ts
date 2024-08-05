import type { EntityPropertySignature } from "../../_metadata/EntityPropertySignature";
import {
	createMetadataTypeInfo,
	getEntityProperty,
} from "../../_metadata/PropertyInfoMap";
import { BacklogEntityMetadata } from "./BacklogEntityMetadata";

export type BacklogMetadataPropertySignature = EntityPropertySignature;

export class BacklogMetadata {
	getEntityMetadata: BacklogMetadataPropertySignature = <T extends object>(
		path: string,
	): BacklogEntityMetadata<T> => {
		const prop = getEntityProperty(path);
		if (!prop) {
			return this.createEmptyEntityMetadata(path);
		}

		const type_info_list = createMetadataTypeInfo(prop.type_info_list);

		return new BacklogEntityMetadata(prop.path, prop.type_name, type_info_list);
	};

	createEmptyEntityMetadata<T>(path: string): BacklogEntityMetadata<T> {
		return new BacklogEntityMetadata(path, "", []);
	}
}
