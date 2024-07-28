import type { BacklogApiContext } from "../../contracts/api/BacklogApiContext";
import type { BacklogHttpResponse } from "./BacklogHttpResponse";
import type { BacklogRequestBody } from "./BacklogRequestOption";
import type { BacklogResponse } from "./BacklogResponse";

export interface BacklogRequest {
	get<T extends object>(
		path: string,
		query?: URLSearchParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<T>>;

	getFile(
		path: string,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<BacklogHttpResponse>>;

	post<T extends object>(
		path: string,
		query?: URLSearchParams,
		body?: BacklogRequestBody,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<T>>;

	put<T extends object>(
		path: string,
		query?: URLSearchParams,
		body?: BacklogRequestBody,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<T>>;

	patch<T extends object>(
		path: string,
		query?: URLSearchParams,
		body?: BacklogRequestBody,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<T>>;

	delete<T extends object>(
		path: string,
		query?: URLSearchParams,
		body?: BacklogRequestBody,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<T>>;
}
