import type { MetadataTypeInfo } from "./MetadataTypeInfo";

export class BacklogEntityMetadata<T> {
	constructor(
		private readonly path: string,
		private readonly type_name: string,
		private readonly type_info_list: MetadataTypeInfo<T>[],
	) {}

	getPath(): string {
		return this.path;
	}

	getTypeName(): string {
		return this.type_name;
	}

	verify(value: unknown, options?: { strict: boolean }): boolean {
		return 0 < this.getTypeInfo(value, options).length;
	}

	getTypeInfo(
		value: unknown,
		options?: { strict: boolean },
	): MetadataTypeInfo<T>[] {
		return this.type_info_list.filter((v) => v.matchType(value, options));
	}
}
