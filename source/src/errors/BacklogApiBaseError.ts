import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";

export class BacklogApiBaseError extends Error {
	public readonly response: BacklogHttpResponse;
	constructor(
		protected readonly options: {
			readonly response: BacklogHttpResponse;
			readonly message: string;
		}
	) {
		super(options.message);
		this.response = options.response;
	}
}
