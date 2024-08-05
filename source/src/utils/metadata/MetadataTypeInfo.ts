import type { MetadataPropertyInfo } from "./MetadataPropertyInfo";

//
export class MetadataTypeInfo<T> {
	constructor(private readonly properties: MetadataPropertyInfo<T>[]) {}

	matchType(
		value: unknown,
		options?: { strict: boolean },
	): value is MetadataTypeInfo<T> {
		const match = this.matchTypeDetail(value);
		if (options?.strict) {
			return match.matchStrict;
		}
		return match.match;
	}

	private matchTypeDetail(value: unknown): {
		match: boolean;
		matchStrict: boolean;
		extraKeys: string[];
		missingKeys: string[];
	} {
		const defkeys = this.properties.map((v) => `${String(v.getName())}`);

		if (value == null || typeof value !== "object") {
			return {
				match: false,
				matchStrict: false,
				extraKeys: [],
				missingKeys: defkeys,
			};
		}
		const extra_keys = new Set(Object.keys(value) as (keyof object)[]);
		const missing_keys = new Set(defkeys);

		for (const datakey of extra_keys) {
			const prop = this.getPropertyInfoByName(datakey);
			if (!prop) {
				continue;
			}

			if (!prop.matchProperty(datakey, value[datakey])) {
				continue;
			}
			extra_keys.delete(datakey);
			missing_keys.delete(datakey);
		}

		return {
			match: false,
			matchStrict: extra_keys.size === 0 && missing_keys.size === 0,
			extraKeys: Array.from(extra_keys),
			missingKeys: Array.from(missing_keys),
		};
	}

	getPropertyInfoByName(
		prop_name: string | keyof T,
	): MetadataPropertyInfo<T> | undefined {
		for (const element of this.properties) {
			if (`${String(element.getName())}` === `${String(prop_name)}`) {
				return element;
			}
		}
		return undefined;
	}
}
