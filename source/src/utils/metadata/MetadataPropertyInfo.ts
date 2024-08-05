import type { MetadataPropertyInfoType } from "./MetadataPropertyInfoType";

export class MetadataPropertyInfo<T> {
	constructor(
		private readonly name: keyof T,
		private readonly types: MetadataPropertyInfoType[],
		private readonly optional: boolean,
	) {}

	getName(): keyof T {
		return this.name;
	}

	isOptional(): boolean {
		return this.optional;
	}

	matchProperty(propName: string | keyof T, value: unknown): boolean {
		if (`${String(this.name)}` !== `${String(propName)}`) {
			return false;
		}
		for (const type of this.types) {
			if (type.matchType(value)) {
				return true;
			}
		}
		return false;
	}
}
