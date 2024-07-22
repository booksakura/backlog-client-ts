import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
import type {
	BacklogRequestResolver as BacklogRequestResolverContract,
	RequestData,
} from "../contracts/api/BacklogRequestResolver";
import { joinUrlPath } from "../utils/BacklogUtil";

export class BacklogRequestResolver implements BacklogRequestResolverContract {
	constructor(private options: { config: BacklogConfig }) {}

	resolve(
		path: string,
		options: BacklogRequestOption,
		query?: URLSearchParams,
	): RequestData {
		const q = query || new URLSearchParams();

		q.append("apiKey", this.options.config.getApiKey());

		return {
			url: this.createUrl(path, q),
			options: options,
		};
	}

	private createUrl(path: string, query?: URLSearchParams): URL {
		const url = new URL(this.options.config.getBaseUrl().toString());

		url.pathname = joinUrlPath(url.pathname, path);

		if (query) {
			query.forEach((value, key) => {
				url.searchParams.append(key, value);
			});
		}

		return url;
	}
}
