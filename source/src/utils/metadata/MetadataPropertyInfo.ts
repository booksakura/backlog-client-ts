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

	matchProperty(value: unknown): boolean {
		for (const type of this.types) {
			if (type.matchType(value)) {
				return true;
			}
		}
		return false;
	}

	toString(): string {
		return `${String(this.name)}${this.isOptional() ? "?" : ""}: ${this.types.join("|")}`;
	}
}
