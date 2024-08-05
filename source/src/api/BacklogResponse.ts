import type { BacklogDataVerifier as BacklogDataVerifierContract } from "../contracts/api/BacklogDataVerifier";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
import type { BacklogResponse as BacklogResponseContract } from "../contracts/api/BacklogResponse";
import { resolveBacklogContainer } from "../utils/BacklogUtil";

export class BacklogResponse<T extends object>
	implements BacklogResponseContract<T>
{
	constructor(
		private options: {
			request: {
				url: URL;
				options: BacklogRequestOption;
			};
			response: BacklogHttpResponse;
			data: T;
			verify: {
				verifier: string | BacklogDataVerifierContract<T>;
				entity_is_array?: boolean;
			};
		},
	) {}

	data(): T {
		return this.options.data;
	}

	getResponse(): BacklogHttpResponse {
		return this.options.response;
	}

	verifier(): BacklogDataVerifierContract<T> {
		if (typeof this.options.verify.verifier === "string") {
			return resolveBacklogContainer<T>("BacklogDataVerifier", {
				response: this,
				verify: {
					entity_path: this.options.verify.verifier,
					entity_is_array: this.options.verify.entity_is_array,
				},
			});
		}
		return this.options.verify.verifier;
	}
}
