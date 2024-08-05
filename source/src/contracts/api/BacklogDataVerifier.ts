import type { RemoveArray } from "../../utils/RemoveArray";
import type { BacklogEntityMetadata } from "../../utils/metadata/BacklogEntityMetadata";

export interface BacklogDataVerifier<T extends object> {
	verify(): boolean;
	getEntityMetadata(): BacklogEntityMetadata<RemoveArray<T>>;
}
