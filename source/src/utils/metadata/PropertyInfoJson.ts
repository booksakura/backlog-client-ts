export interface PropertyInfoJson {
	readonly name: string;
	readonly type:
		| "boolean"
		| "number"
		| "string"
		| "array"
		| "object"
		| "null"
		| "undefined";
	readonly optional: boolean;
}
