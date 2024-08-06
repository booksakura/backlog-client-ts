import type { MetadataPropertyInfo } from "./MetadataPropertyInfo";

export interface MatchDetail {
	match: boolean;
	matchStrict: boolean;
	extraKeys: string[];
	missingKeys: string[];
	differenceKeys: {
		key: string;
		actual: unknown;
		expected: string;
	}[];
}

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

	matchTypeDetail(value: unknown): MatchDetail {
		const defkeys = this.properties.map((v) => `${String(v.getName())}`);

		if (value == null || typeof value !== "object") {
			return {
				match: false,
				matchStrict: false,
				extraKeys: [],
				missingKeys: defkeys,
				differenceKeys: [],
			};
		}
		const extra_keys = new Set(Object.keys(value) as (keyof object)[]);
		const missing_keys = new Set(defkeys);
		const difference_keys: {
			key: string;
			actual: unknown;
			expected: string;
		}[] = [];

		for (const datakey of extra_keys) {
			const prop = this.getPropertyInfoByName(datakey);
			if (!prop) {
				continue;
			}
			extra_keys.delete(datakey);
			missing_keys.delete(datakey);

			const val = value[datakey];
			if (prop.matchProperty(val)) {
				continue;
			}
			difference_keys.push({
				key: datakey,
				expected: `${prop}`,
				actual: val,
			});
		}

		return {
			match: missing_keys.size === 0 && difference_keys.length === 0,
			matchStrict:
				missing_keys.size === 0 &&
				extra_keys.size === 0 &&
				difference_keys.length === 0,
			extraKeys: Array.from(extra_keys),
			missingKeys: Array.from(missing_keys),
			differenceKeys: difference_keys,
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
