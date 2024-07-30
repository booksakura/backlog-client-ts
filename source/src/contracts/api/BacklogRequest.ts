import type { BacklogApiContext } from "../api/BacklogApiContext";
import type { BacklogRequestBody } from "./BacklogRequestOption";
import type { BacklogResponse } from "./BacklogResponse";
import type { BacklogResponseFile } from "./BacklogResponseFile";
import type { BacklogResponseNoContent } from "./BacklogResponseNoContent";

export interface BacklogRequest {
	get<T extends object>(
		path: string,
		query?: URLSearchParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<T>>;

	getFile(
		path: string,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<BacklogResponseFile>>;

	post<T extends object>(
		path: string,
		query?: URLSearchParams,
		body?: BacklogRequestBody,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<T>>;

	postNoContent(
		path: string,
		query?: URLSearchParams,
		body?: BacklogRequestBody,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<BacklogResponseNoContent>>;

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
