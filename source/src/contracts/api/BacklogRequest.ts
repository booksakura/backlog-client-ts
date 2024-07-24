import type { BacklogApiContext } from "../../contracts/api/BacklogApiContext";
import type { BacklogHttpResponse } from "./BacklogHttpResponse";
import type { BacklogResponse } from "./BacklogResponse";

export interface BacklogRequest {
	get<T extends object>(
		path: string,
		query?: URLSearchParams,
		context?: BacklogApiContext,
		// body?: FormData,
	): Promise<BacklogResponse<T>>;

	getFile(
		path: string,
		context?: BacklogApiContext,
		// query?: URLSearchParams
	): Promise<BacklogResponse<BacklogHttpResponse>>;
}
