import { createBacklogApiSpec, getApiSpec } from "../../_metadata/ApiSpec";
import type { EntityPath2TypeSignature } from "../../_metadata/EntityPath2TypeSignature";
import {
	createMetadataTypeInfo,
	getEntityProperty,
} from "../../_metadata/PropertyInfoMap";
import type { RequestMethod } from "../../types/RequestMethod";
import type { BacklogApiSpec } from "./BacklogApiSpec";
import { BacklogEntityMetadata } from "./BacklogEntityMetadata";
import { MetaTypeKey } from "./MetaTypeKey";

export type BacklogMetadataPropertySignature = EntityPath2TypeSignature;

export const getMetaTypeKey: BacklogMetadataPropertySignature = <T>(
	path: string,
): MetaTypeKey<T> => {
	return new MetaTypeKey(path);
};

export class BacklogMetadata<T> {
	getEntityMetadata(key: MetaTypeKey<T>): BacklogEntityMetadata<T> {
		const prop = getEntityProperty(key.getMetaDataPath());
		if (!prop) {
			return this.createEmptyEntityMetadata(key);
		}
		const type_info_list = createMetadataTypeInfo(prop.type_info_list);
		return new BacklogEntityMetadata(key, prop.type_name, type_info_list);
	}

	createEmptyEntityMetadata(key?: MetaTypeKey<T>): BacklogEntityMetadata<T> {
		return new BacklogEntityMetadata(key ?? new MetaTypeKey<T>(""), "", []);
	}

	getApiSpec(
		endpoint: string,
		method: RequestMethod,
	): BacklogApiSpec | undefined {
		const spec = getApiSpec(endpoint, method);
		if (!spec) {
			return undefined;
		}
		const api_spec = createBacklogApiSpec(spec);
		return api_spec;
	}
}
