import { getPropertyInfoJson } from "../../_metadata/PropertyInfoMap";
import type { PropertySignature } from "../../_metadata/PropertySignature";
import { PropertyInfo } from "./PropertyInfo";

export class BacklogMetadata {
	getPropertyList: PropertySignature = <T extends object>(
		path: string,
	): PropertyInfo<T>[] => {
		const tmp = getPropertyInfoJson(path) ?? [];
		return tmp.map(
			(v) => new PropertyInfo(v.name as unknown as keyof T, v.type, v.optional),
		);
	};
}
