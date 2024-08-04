export class PropertyInfo<T extends object> {
	constructor(
		readonly name: keyof T,
		readonly type:
			| "boolean"
			| "number"
			| "string"
			| "array"
			| "object"
			| "undefined",
		readonly optional: boolean,
	) {}
}
