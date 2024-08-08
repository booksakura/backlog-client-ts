import type { BacklogDataValidator as BacklogDataValidatorContract } from "../contracts/api/BacklogDataValidator";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
import type { BacklogResponse as BacklogResponseContract } from "../contracts/api/BacklogResponse";
import { BacklogError } from "../errors/BacklogError";
import type { RequestMethod } from "../types/RequestMethod";
import { resolveBacklogContainer } from "../utils/BacklogUtil";
import type { BacklogApiSpec } from "../utils/metadata/BacklogApiSpec";
import { BacklogMetadata } from "../utils/metadata/BacklogMetadata";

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
			spec: {
				endpoint: string;
				method: RequestMethod;
			};
		},
	) {}

	data(): T {
		return this.options.data;
	}

	getResponse(): BacklogHttpResponse {
		return this.options.response;
	}

	validator(): BacklogDataValidatorContract<T> {
		const spec = this.getSpec();
		return resolveBacklogContainer<T>("BacklogDataValidator", {
			response: this,
			validate: {
				entity_type_key: spec.getEntityTypeKey(),
			},
		});
	}

	getSpec(): BacklogApiSpec<T> {
		const meta = new BacklogMetadata<T>();
		if (this.options.spec.endpoint && this.options.spec.method) {
			const spec = meta.getApiSpec(
				this.options.spec.endpoint,
				this.options.spec.method,
			);
			if (spec) {
				return spec;
			}
		}
		throw new BacklogError("Api Spec Metadata Not Found");
	}
}
