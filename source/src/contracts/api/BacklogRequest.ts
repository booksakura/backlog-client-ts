import type { BacklogApiContext } from "../api/BacklogApiContext";
import type {
	BacklogRequestOptions,
	BacklogRequestOptionsGet,
} from "./BacklogRequestOption";
import type { BacklogResponse } from "./BacklogResponse";
import type { BacklogResponseFile } from "./BacklogResponseFile";
import type { BacklogResponseNoContent } from "./BacklogResponseNoContent";

export interface BacklogRequest {
	get<T extends object>(
		options: BacklogRequestOptionsGet<T>,
	): Promise<BacklogResponse<T>>;

	getFile(options: { path: string; context?: BacklogApiContext }): Promise<
		BacklogResponse<BacklogResponseFile>
	>;

	post<T extends object>(
		options: BacklogRequestOptions<T>,
	): Promise<BacklogResponse<T>>;

	postNoContent(
		options: BacklogRequestOptions<object>,
	): Promise<BacklogResponse<BacklogResponseNoContent>>;

	put<T extends object>(
		options: BacklogRequestOptions<T>,
	): Promise<BacklogResponse<T>>;

	patch<T extends object>(
		options: BacklogRequestOptions<T>,
	): Promise<BacklogResponse<T>>;

	delete<T extends object>(
		options: BacklogRequestOptions<T>,
	): Promise<BacklogResponse<T>>;
}
