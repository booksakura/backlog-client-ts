import type { BacklogDataValidator as BacklogDataValidatorContract } from "../contracts/api/BacklogDataValidator";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
import type { BacklogResponse as BacklogResponseContract } from "../contracts/api/BacklogResponse";
import { resolveBacklogContainer } from "../utils/BacklogUtil";
import { MetaTypeKey } from "../utils/metadata/MetaTypeKey";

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
			validate: {
				validator: MetaTypeKey<T> | BacklogDataValidatorContract<T>;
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
		if (this.options.validate.validator instanceof MetaTypeKey) {
			return resolveBacklogContainer<T>("BacklogDataValidator", {
				response: this,
				validate: {
					entity_type_key: this.options.validate.validator,
				},
			});
		}
		return this.options.validate.validator;
	}
}
