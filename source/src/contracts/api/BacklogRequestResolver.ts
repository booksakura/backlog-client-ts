import type { BacklogRequestOption } from "./BacklogRequestOption";

export interface RequestData {
	url: URL;
	options: BacklogRequestOption;
}

export interface BacklogRequestResolver {
	resolve(
		path: string,
		options: BacklogRequestOption,
		query?: URLSearchParams,
	): RequestData;
}
