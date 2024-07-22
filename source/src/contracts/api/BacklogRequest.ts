import type { BacklogHttpResponse } from "./BacklogHttpResponse";
import type { BacklogResponse } from "./BacklogResponse";

export interface BacklogRequest {
	get<T extends object>(
		path: string,
		query?: URLSearchParams,
		// body?: FormData,
	): Promise<BacklogResponse<T>>;

	getFile(
		path: string,
		// query?: URLSearchParams
	): Promise<BacklogResponse<BacklogHttpResponse>>;
}
