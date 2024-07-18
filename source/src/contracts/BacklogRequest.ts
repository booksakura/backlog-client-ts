import type { BacklogResponse } from "./BacklogResponse";

export type RequestOption = {
	method?: string;
	headers?: Headers;
	body?: FormData | URLSearchParams;
	mode?: "cors" | "no-cors" | "same-origin";
	signal?: AbortSignal;
};

export interface BacklogRequest {
	get<T>(
		path: string,
		query?: URLSearchParams,
		body?: FormData,
	): Promise<BacklogResponse<T>>;
	fetch(url: string | URL, options: RequestOption): Promise<Response>;
}
