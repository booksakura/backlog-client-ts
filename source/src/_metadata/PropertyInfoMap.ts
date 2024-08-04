import type { PropertyInfoJson } from "../utils/metadata/PropertyInfoJson";

export function getPropertyInfoJson(
	path: string,
): PropertyInfoJson[] | undefined {
	const c = PropertyInfoMap.get(path) ?? [];
	return c.map((v) => {
		return { name: v[0], type: v[1], optional: v[2] };
	});
}

type PropertyInfoJsonIn = [
	string, // name
	"boolean" | "number" | "string" | "array" | "object" | "undefined", // type
	boolean, //optional
];

const PropertyInfoMap: Map<string, PropertyInfoJsonIn[]> = new Map([
	["AddCategoryParams", [["aaa", "boolean", false]]],
]);
