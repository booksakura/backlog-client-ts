import type { BacklogDataVerifier as BacklogDataVerifierContract } from "../contracts/api/BacklogDataVerifier";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { RemoveArray } from "../utils/RemoveArray";
import type { BacklogEntityMetadata } from "../utils/metadata/BacklogEntityMetadata";
import { BacklogMetadata } from "../utils/metadata/BacklogMetadata";

export class BacklogDataVerifier<T extends object>
	implements BacklogDataVerifierContract<T>
{
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	private readonly verify_path: any;
	constructor(
		private options: {
			response: BacklogResponse<T>;
			verify: {
				entity_path: string;
				entity_is_array: boolean;
			};
		},
	) {
		this.verify_path = this.options.verify.entity_path ?? "";
	}

	getEntityMetadata(): BacklogEntityMetadata<RemoveArray<T>> {
		const meta = new BacklogMetadata();
		const metadata = meta.getEntityMetadata(this.verify_path);
		return metadata as BacklogEntityMetadata<RemoveArray<T>>;
	}

	verify(): boolean {
		const data = this.options.response.data();
		if (this.options.verify.entity_is_array) {
			if (Array.isArray(data)) {
				const metadata = this.getEntityMetadata();
				for (const d of data) {
					if (!metadata.verify(d)) {
						return false;
					}
				}
				return true;
			}
			return false;
		}
		const metadata = this.getEntityMetadata();
		return metadata.verify(data);
	}
}
