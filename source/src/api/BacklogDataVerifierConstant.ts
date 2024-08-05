import type { BacklogDataVerifier as BacklogDataVerifierContract } from "../contracts/api/BacklogDataVerifier";
import type { RemoveArray } from "../utils/RemoveArray";
import type { BacklogEntityMetadata } from "../utils/metadata/BacklogEntityMetadata";
import { BacklogMetadata } from "../utils/metadata/BacklogMetadata";

export class BacklogDataVerifierConstant<T extends object>
	implements BacklogDataVerifierContract<T>
{
	constructor(
		private options: {
			verify: boolean;
		},
	) {}

	getEntityMetadata(): BacklogEntityMetadata<RemoveArray<T>> {
		const meta = new BacklogMetadata();
		return meta.createEmptyEntityMetadata("");
	}

	verify(): boolean {
		return this.options.verify;
	}
}
