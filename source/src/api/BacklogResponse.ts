import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
import type { BacklogResponse as BacklogResponseContract } from "../contracts/api/BacklogResponse";

export class BacklogResponse<T extends object>
	implements BacklogResponseContract<T>
{
	constructor(
		private request: {
			url: URL;
			options: BacklogRequestOption;
		},
		private response: BacklogHttpResponse,
		private data: T,
	) {}

	get(): T {
		return this.data;
	}
}
