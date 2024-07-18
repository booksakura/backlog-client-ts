import type { RequestOption } from "./BacklogRequest";

export interface RequestData {
	url: URL;
	options: RequestOption;
}

export interface BacklogRequestResolver {
	resolve(
		path: string,
		options: RequestOption,
		query?: URLSearchParams,
	): RequestData;
}
