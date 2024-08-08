import { getMetaTypeKey } from "./BacklogMetadata";
import type { MetaTypeKey } from "./MetaTypeKey";
import type { MetadataApiSpecInfo } from "./MetadataApiSpecInfo";

export class BacklogApiSpec<T> {
	private readonly entity_key: MetaTypeKey<T>;
	constructor(private readonly info: MetadataApiSpecInfo) {
		// biome-ignore lint/suspicious/noExplicitAny: <explanation>
		const path = this.info.entity_path as any;
		this.entity_key = getMetaTypeKey(path) as MetaTypeKey<T>;
	}

	getEntityTypeKey(): MetaTypeKey<T> {
		return this.entity_key;
	}
}
