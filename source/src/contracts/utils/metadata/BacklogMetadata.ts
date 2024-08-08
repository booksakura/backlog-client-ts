import type { RequestMethod } from "../../../types/RequestMethod";
import type { BacklogApiSpec } from "./BacklogApiSpec";
import type { BacklogEntityMetadata } from "./BacklogEntityMetadata";
import type { MetaTypeKey } from "./MetaTypeKey";

export interface BacklogMetadata<T> {
	getEntityMetadata(key: MetaTypeKey<T>): BacklogEntityMetadata<T>;

	createEmptyEntityMetadata(key?: MetaTypeKey<T>): BacklogEntityMetadata<T>;

	getApiSpec(
		endpoint: string,
		method: RequestMethod,
	): BacklogApiSpec<T> | undefined;
}
