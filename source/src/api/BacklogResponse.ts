import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
import type { BacklogResponse as BacklogResponseContract } from "../contracts/api/BacklogResponse";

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
		},
	) {}

	data(): T {
		return this.options.data;
	}

	getResponse(): BacklogHttpResponse {
		return this.options.response;
	}
}
